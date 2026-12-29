import { NextResponse } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/data/site";
import {
  createSubmission,
  markSubmissionEmailSent,
} from "@/lib/services/submission.service";
import { getSiteSettings } from "@/lib/services/settings.service";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  buildAdminNotificationEmail,
  buildUserConfirmationEmail,
} from "@/lib/email/templates";
import {
  getConfiguredFromEmail,
  isCustomSenderConfigured,
  sendResendEmail,
} from "@/lib/email/resend";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Full name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  phone: z.string().trim().max(40, "Phone number is too long.").optional(),
  service: z.string().trim().max(120, "Service name is too long.").optional(),
  date: z.string().trim().max(30, "Invalid date.").optional(),
  time: z.string().trim().max(20, "Invalid time.").optional(),
  message: z
    .string()
    .trim()
    .max(2000, "Message must be 2000 characters or fewer.")
    .optional(),
  mode: z.enum(["contact", "appointment"]).default("contact"),
  website: z.string().max(200).optional(), // honeypot
  turnstileToken: z.string().max(2048).optional(),
});

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = await checkRateLimit({
      key: `rl:contact:${ip}`,
      limit: 10,
      windowSeconds: 900,
    });

    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many requests. Please wait a few minutes before submitting again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid form data." },
        { status: 400 }
      );
    }

    // Honeypot check: silently succeed for bots without processing
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    // Optional Cloudflare Turnstile verification when TURNSTILE_SECRET_KEY is configured
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
    if (turnstileSecret) {
      const token = parsed.data.turnstileToken;
      if (!token) {
        return NextResponse.json(
          { error: "Please complete the human verification check." },
          { status: 400 }
        );
      }

      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: turnstileSecret,
            response: token,
            remoteip: ip,
          }),
        }
      );

      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData.success) {
        return NextResponse.json(
          { error: "Human verification failed. Please try again." },
          { status: 400 }
        );
      }
    }

    const { fullName, email, phone, service, date, time, message, mode } =
      parsed.data;

    // 1. Persist to Neon PostgreSQL first
    const saved = await createSubmission({
      fullName,
      email,
      phone,
      service,
      preferredDate: date,
      preferredTime: time,
      message,
      mode,
    });

    // 2. Send branded Nalvora emails via Resend (non-blocking for DB-saved inquiries)
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      try {
        const settings = await getSiteSettings();
        const fromEmail = getConfiguredFromEmail();
        const clinicEmail = settings.email || siteConfig.email;
        const adminRecipient =
          process.env.CONTACT_TO_EMAIL?.trim() || clinicEmail;

        const emailPayload = {
          fullName,
          email,
          phone,
          service,
          date,
          time,
          message,
          mode,
          submissionId: saved?.id ?? null,
          clinicPhone: settings.phone || siteConfig.phone,
          clinicEmail,
          siteUrl: siteConfig.url,
        };

        const adminEmail = buildAdminNotificationEmail(emailPayload);
        const shouldSendAutoReply =
          isCustomSenderConfigured(fromEmail) &&
          process.env.CONTACT_AUTO_REPLY_ENABLED !== "false";

        const sendTasks = [
          sendResendEmail(resendKey, {
            from: fromEmail,
            to: [adminRecipient],
            replyTo: email,
            subject: adminEmail.subject,
            html: adminEmail.html,
            text: adminEmail.text,
          }),
        ];

        if (shouldSendAutoReply) {
          const userEmail = buildUserConfirmationEmail(emailPayload);
          sendTasks.push(
            sendResendEmail(resendKey, {
              from: fromEmail,
              to: [email],
              replyTo: clinicEmail,
              subject: userEmail.subject,
              html: userEmail.html,
              text: userEmail.text,
            })
          );
        }

        const results = await Promise.all(sendTasks);
        const adminResult = results[0];
        const autoReplyResult = results[1];

        if (adminResult.ok) {
          if (saved?.id) {
            await markSubmissionEmailSent(saved.id);
          }
        } else {
          console.error(
            "Resend admin delivery failed:",
            adminResult.status,
            adminResult.error
          );
          if (!saved) {
            return NextResponse.json(
              {
                error:
                  "Unable to deliver message right now. Please try again.",
              },
              { status: 502 }
            );
          }
        }

        if (autoReplyResult && !autoReplyResult.ok) {
          console.error(
            "Resend confirmation delivery failed:",
            autoReplyResult.status,
            autoReplyResult.error
          );
        }
      } catch (err) {
        console.error("Resend request error:", err);
        if (!saved) {
          return NextResponse.json(
            {
              error: "Unable to deliver message right now. Please try again.",
            },
            { status: 502 }
          );
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
