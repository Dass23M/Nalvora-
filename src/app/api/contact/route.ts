import { NextResponse } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/data/site";
import {
  createSubmission,
  markSubmissionEmailSent,
} from "@/lib/services/submission.service";
import { getSiteSettings } from "@/lib/services/settings.service";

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
});

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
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

    // 2. Send Resend email notification (non-blocking for DB-saved inquiries)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const settings = await getSiteSettings();
        const safeName = escapeHtml(fullName);
        const safeEmail = escapeHtml(email);
        const safePhone = escapeHtml(phone || "N/A");
        const safeService = escapeHtml(service || "N/A");
        const safeDate = date ? escapeHtml(date) : "";
        const safeTime = time ? escapeHtml(time) : "";
        const safeMessage = escapeHtml(message || "N/A").replaceAll(
          "\n",
          "<br />"
        );

        const subject =
          mode === "appointment"
            ? `New Appointment Request from ${fullName}`
            : `New Contact Message from ${fullName}`;

        const html = `
          <h2>${escapeHtml(subject)}</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <p><strong>Service:</strong> ${safeService}</p>
          ${safeDate ? `<p><strong>Preferred Date:</strong> ${safeDate}</p>` : ""}
          ${safeTime ? `<p><strong>Preferred Time:</strong> ${safeTime}</p>` : ""}
          <p><strong>Message:</strong><br />${safeMessage}</p>
        `;

        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
            to: [
              process.env.CONTACT_TO_EMAIL ||
                settings.email ||
                siteConfig.email,
            ],
            reply_to: email,
            subject,
            html,
          }),
        });

        if (emailRes.ok) {
          if (saved?.id) {
            await markSubmissionEmailSent(saved.id);
          }
        } else {
          const errText = await emailRes.text().catch(() => "");
          console.error("Resend delivery failed:", emailRes.status, errText);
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
