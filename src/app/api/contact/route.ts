import { NextResponse } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/data/site";
import { createSubmission } from "@/lib/services/submission.service";
import { getSiteSettings } from "@/lib/services/settings.service";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  service: z.string().trim().optional(),
  date: z.string().trim().optional(),
  time: z.string().trim().optional(),
  message: z.string().trim().optional(),
  mode: z.enum(["contact", "appointment"]).default("contact"),
  website: z.string().optional(), // honeypot
});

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

    // 1. Persist to Neon PostgreSQL when DATABASE_URL is configured
    await createSubmission({
      fullName,
      email,
      phone,
      service,
      preferredDate: date,
      preferredTime: time,
      message,
      mode,
    });

    // 2. Optional Resend email notification when RESEND_API_KEY is configured
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const settings = await getSiteSettings();
      const subject =
        mode === "appointment"
          ? `New Appointment Request from ${fullName}`
          : `New Contact Message from ${fullName}`;

      const html = `
        <h2>${subject}</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "N/A"}</p>
        <p><strong>Service:</strong> ${service || "N/A"}</p>
        ${date ? `<p><strong>Preferred Date:</strong> ${date}</p>` : ""}
        ${time ? `<p><strong>Preferred Time:</strong> ${time}</p>` : ""}
        <p><strong>Message:</strong> ${message || "N/A"}</p>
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
            process.env.CONTACT_TO_EMAIL || settings.email || siteConfig.email,
          ],
          reply_to: email,
          subject,
          html,
        }),
      });

      if (!emailRes.ok) {
        return NextResponse.json(
          { error: "Unable to deliver message right now. Please try again." },
          { status: 502 }
        );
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
