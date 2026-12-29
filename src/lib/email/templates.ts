import { siteConfig } from "@/data/site";

export interface InquiryEmailPayload {
  fullName: string;
  email: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
  message?: string;
  mode: "contact" | "appointment";
  submissionId?: string | null;
  clinicPhone?: string;
  clinicEmail?: string;
  siteUrl?: string;
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Strips CR/LF control characters and trims length to prevent email header injection.
 */
export function sanitizeHeaderValue(value: string, maxLength = 120): string {
  return value
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function resolvePublicSiteUrl(rawUrl?: string): string {
  const candidate = (rawUrl || siteConfig.url || "https://nalvoracare.com")
    .trim()
    .replace(/\/+$/, "");

  // Ensure email clients can always fetch hosted assets (never point to localhost)
  if (
    !candidate.startsWith("https://") ||
    candidate.includes("localhost") ||
    candidate.includes("127.0.0.1")
  ) {
    return "https://nalvoracare.com";
  }

  return candidate;
}

function formatReadableDate(rawDate?: string): string {
  if (!rawDate) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(rawDate.trim());
  if (!match) return rawDate.trim();
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  if (month < 1 || month > 12 || day < 1 || day > 31) return rawDate.trim();
  return `${months[month - 1]} ${day}, ${year}`;
}

function buildDetailRow(label: string, valueHtml: string): string {
  return `
    <tr>
      <td style="padding:11px 14px;border-bottom:1px solid #EAE6DC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#627475;width:36%;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:11px 14px;border-bottom:1px solid #EAE6DC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;line-height:1.5;color:#1E3536;vertical-align:top;">
        ${valueHtml}
      </td>
    </tr>`;
}

function wrapEmailLayout(params: {
  preheader: string;
  eyebrow: string;
  heading: string;
  bodyHtml: string;
  footerHtml: string;
  publicSiteUrl: string;
}): string {
  const logoUrl = `${params.publicSiteUrl}/images/nalvora-header-horizontal.png`;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <meta name="supported-color-schemes" content="light" />
    <title>${escapeHtml(params.heading)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F4F2EC;-webkit-font-smoothing:antialiased;">
    <!-- Preheader text (hidden preview in inbox list) -->
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
      ${escapeHtml(params.preheader)}
      &nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
    </div>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#F4F2EC;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E6E1D6;border-radius:10px;overflow:hidden;">
            <!-- Brand Header -->
            <tr>
              <td align="center" style="background-color:#FFFFFF;padding:24px 32px;border-bottom:1px solid #EFECE4;">
                <a href="${escapeHtml(params.publicSiteUrl)}" style="text-decoration:none;display:inline-block;">
                  <img src="${escapeHtml(logoUrl)}" alt="Nalvora — A New Beginning For Change" width="180" style="display:block;max-width:180px;height:auto;border:0;outline:none;" />
                </a>
              </td>
            </tr>

            <!-- Teal Hero Band -->
            <tr>
              <td style="background-color:#1E3536;padding:28px 32px;">
                <p style="margin:0 0 8px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#F7B69E;">
                  ${escapeHtml(params.eyebrow)}
                </p>
                <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:400;line-height:1.3;color:#FFFFFF;">
                  ${escapeHtml(params.heading)}
                </h1>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:30px 32px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14.5px;line-height:1.65;color:#334748;">
                ${params.bodyHtml}
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#F8F6F1;padding:22px 32px;border-top:1px solid #EAE6DC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;line-height:1.6;color:#627475;">
                ${params.footerHtml}
              </td>
            </tr>
          </table>

          <p style="margin:16px 0 0 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:11.5px;color:#7C8B8C;text-align:center;">
            Nalvora Counseling &amp; Care &middot; Online Telehealth Consultations
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildAdminNotificationEmail(
  payload: InquiryEmailPayload
): RenderedEmail {
  const publicSiteUrl = resolvePublicSiteUrl(payload.siteUrl);
  const cleanName = sanitizeHeaderValue(payload.fullName, 100) || "Client";
  const isAppointment = payload.mode === "appointment";

  const subject = isAppointment
    ? `[Nalvora] New Appointment Request — ${cleanName}`
    : `[Nalvora] New Contact Inquiry — ${cleanName}`;

  const safeName = escapeHtml(payload.fullName.trim());
  const safeEmail = escapeHtml(payload.email.trim());
  const safePhone = escapeHtml(payload.phone?.trim() || "Not provided");
  const safeService = escapeHtml(payload.service?.trim() || "Not specified");
  const readableDate = formatReadableDate(payload.date);
  const safeDate = readableDate ? escapeHtml(readableDate) : "";
  const safeTime = payload.time?.trim() ? escapeHtml(payload.time.trim()) : "";
  const safeMessage = escapeHtml(
    payload.message?.trim() || "No message provided."
  ).replaceAll("\n", "<br />");

  const refCode = payload.submissionId
    ? payload.submissionId.slice(-8).toUpperCase()
    : "";

  const rows: string[] = [
    buildDetailRow("Full Name", `<strong>${safeName}</strong>`),
    buildDetailRow(
      "Email Address",
      `<a href="mailto:${safeEmail}" style="color:#D85E36;text-decoration:none;font-weight:500;">${safeEmail}</a>`
    ),
    buildDetailRow(
      "Phone Number",
      payload.phone?.trim()
        ? `<a href="tel:${escapeHtml(payload.phone.replace(/\s+/g, ""))}" style="color:#1E3536;text-decoration:none;">${safePhone}</a>`
        : `<span style="color:#8A9798;">Not provided</span>`
    ),
    buildDetailRow("Service", safeService),
  ];

  if (safeDate) {
    rows.push(buildDetailRow("Preferred Date", safeDate));
  }
  if (safeTime) {
    rows.push(buildDetailRow("Preferred Time", safeTime));
  }
  if (refCode) {
    rows.push(
      buildDetailRow(
        "Reference ID",
        `<span style="font-family:'SFMono-Regular',Consolas,monospace;font-size:12.5px;background:#F4F2EC;padding:2px 6px;border-radius:4px;color:#1E3536;">#${escapeHtml(refCode)}</span>`
      )
    );
  }

  const replyHref = `mailto:${encodeURIComponent(payload.email.trim())}?subject=${encodeURIComponent(
    `Re: Your ${isAppointment ? "Appointment Request" : "Inquiry"} at Nalvora`
  )}`;
  const adminHref = `${publicSiteUrl}/admin/messages`;

  const bodyHtml = `
    <p style="margin:0 0 18px 0;">
      A new <strong>${isAppointment ? "appointment request" : "contact inquiry"}</strong> has been submitted through the Nalvora website and saved to your admin dashboard.
    </p>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border:1px solid #EAE6DC;border-radius:6px;overflow:hidden;border-collapse:collapse;margin:0 0 22px 0;">
      ${rows.join("")}
    </table>

    <p style="margin:0 0 8px 0;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#627475;">
      Client Message
    </p>
    <div style="background-color:#F8F6F1;border-left:3px solid #F17C53;padding:14px 16px;border-radius:0 6px 6px 0;font-size:14px;line-height:1.65;color:#1E3536;margin:0 0 26px 0;">
      ${safeMessage}
    </div>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td style="padding-right:10px;padding-bottom:8px;">
          <a href="${escapeHtml(replyHref)}" style="display:inline-block;background-color:#F17C53;color:#FFFFFF;text-decoration:none;font-size:13.5px;font-weight:600;padding:11px 20px;border-radius:6px;">
            Reply to Client
          </a>
        </td>
        <td style="padding-bottom:8px;">
          <a href="${escapeHtml(adminHref)}" style="display:inline-block;background-color:#1E3536;color:#FFFFFF;text-decoration:none;font-size:13.5px;font-weight:600;padding:11px 20px;border-radius:6px;">
            Open Admin Dashboard
          </a>
        </td>
      </tr>
    </table>

    <p style="margin:18px 0 0 0;font-size:12.5px;color:#627475;">
      Tip: You can also hit <strong>Reply</strong> directly in your inbox to respond to <strong>${safeName}</strong>.
    </p>
  `;

  const footerHtml = `
    <p style="margin:0;">
      This automated notification was generated by <strong>Nalvora</strong> (${escapeHtml(publicSiteUrl)}). Please keep client inquiries strictly confidential in accordance with our privacy policy.
    </p>
  `;

  const html = wrapEmailLayout({
    preheader: `${cleanName} submitted a ${isAppointment ? "new appointment request" : "new contact message"}${payload.service ? ` for ${payload.service}` : ""}.`,
    eyebrow: isAppointment ? "Appointment Request" : "Website Inquiry",
    heading: isAppointment
      ? "New Appointment Request Received"
      : "New Contact Message Received",
    bodyHtml,
    footerHtml,
    publicSiteUrl,
  });

  const textLines = [
    isAppointment
      ? "NEW APPOINTMENT REQUEST — NALVORA"
      : "NEW CONTACT INQUIRY — NALVORA",
    "----------------------------------------",
    `Name: ${payload.fullName.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Phone: ${payload.phone?.trim() || "Not provided"}`,
    `Service: ${payload.service?.trim() || "Not specified"}`,
    ...(readableDate ? [`Preferred Date: ${readableDate}`] : []),
    ...(payload.time?.trim() ? [`Preferred Time: ${payload.time.trim()}`] : []),
    ...(refCode ? [`Reference ID: #${refCode}`] : []),
    "",
    "Message:",
    payload.message?.trim() || "No message provided.",
    "",
    `Manage in Admin Dashboard: ${adminHref}`,
  ];

  return {
    subject,
    html,
    text: textLines.join("\n"),
  };
}

export function buildUserConfirmationEmail(
  payload: InquiryEmailPayload
): RenderedEmail {
  const publicSiteUrl = resolvePublicSiteUrl(payload.siteUrl);
  const clinicPhone = payload.clinicPhone?.trim() || siteConfig.phone;
  const clinicEmail = payload.clinicEmail?.trim() || siteConfig.email;
  const firstName = sanitizeHeaderValue(
    payload.fullName.trim().split(/\s+/)[0] || payload.fullName,
    60
  );
  const isAppointment = payload.mode === "appointment";

  const subject = isAppointment
    ? "We received your appointment request — Nalvora"
    : "Thank you for contacting Nalvora — We received your message";

  const safeFirstName = escapeHtml(firstName || "there");
  const safeService = escapeHtml(
    payload.service?.trim() || "General Counseling Inquiry"
  );
  const readableDate = formatReadableDate(payload.date);
  const safeDate = readableDate ? escapeHtml(readableDate) : "";
  const safeTime = payload.time?.trim() ? escapeHtml(payload.time.trim()) : "";
  const refCode = payload.submissionId
    ? payload.submissionId.slice(-8).toUpperCase()
    : "";

  const summaryRows: string[] = [buildDetailRow("Service", safeService)];
  if (safeDate) {
    summaryRows.push(buildDetailRow("Preferred Date", safeDate));
  }
  if (safeTime) {
    summaryRows.push(buildDetailRow("Preferred Time", safeTime));
  }
  if (refCode) {
    summaryRows.push(
      buildDetailRow(
        "Reference ID",
        `<span style="font-family:'SFMono-Regular',Consolas,monospace;font-size:12.5px;background:#F4F2EC;padding:2px 6px;border-radius:4px;color:#1E3536;">#${escapeHtml(refCode)}</span>`
      )
    );
  }

  const bodyHtml = `
    <p style="margin:0 0 14px 0;">
      Dear <strong>${safeFirstName}</strong>,
    </p>
    <p style="margin:0 0 18px 0;">
      Thank you for reaching out to <strong>Nalvora</strong>. We have safely received your ${isAppointment ? "appointment request" : "message"}, and your inquiry is treated with strict confidentiality.
    </p>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border:1px solid #EAE6DC;border-radius:6px;overflow:hidden;border-collapse:collapse;margin:0 0 22px 0;">
      ${summaryRows.join("")}
    </table>

    <p style="margin:0 0 10px 0;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#627475;">
      What Happens Next
    </p>
    <ul style="margin:0 0 22px 0;padding-left:20px;color:#334748;">
      <li style="margin-bottom:6px;">
        Our care coordinator will review your request and respond within <strong>24 hours</strong> during working hours.
      </li>
      <li style="margin-bottom:6px;">
        All counseling sessions are conducted <strong>100% online</strong> via private, confidential video consultations.
      </li>
      <li>
        Need to update your details or ask an urgent scheduling question? Simply reply to this email or contact us on <strong>${escapeHtml(clinicPhone)}</strong>.
      </li>
    </ul>

    <div style="background-color:#F8F6F1;border:1px solid #E6E1D6;border-radius:6px;padding:14px 16px;margin:0 0 24px 0;font-size:13px;color:#334748;">
      <strong style="color:#1E3536;">Operating Hours (Sri Lanka Time)</strong><br />
      Mon – Fri: 8:00 – 19:30 &nbsp;&middot;&nbsp; Sat: 8:00 – 17:30 &nbsp;&middot;&nbsp; Sun: Closed
    </div>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px 0;">
      <tr>
        <td>
          <a href="${escapeHtml(publicSiteUrl)}" style="display:inline-block;background-color:#F17C53;color:#FFFFFF;text-decoration:none;font-size:13.5px;font-weight:600;padding:11px 22px;border-radius:6px;">
            Visit Nalvora
          </a>
        </td>
      </tr>
    </table>

    <p style="margin:0;font-size:14px;color:#1E3536;">
      Warm regards,<br />
      <strong>The Nalvora Care Team</strong><br />
      <span style="font-size:12.5px;color:#627475;">A New Beginning For Change</span>
    </p>
  `;

  const footerHtml = `
    <p style="margin:0 0 10px 0;">
      <strong>Need Immediate Support?</strong> Nalvora provides scheduled online counseling and is not a 24/7 crisis line. If you or someone you know is in immediate distress in Sri Lanka, please call <strong>1926</strong> (National Mental Health Helpline), <strong>1333</strong> (CCCline), <strong>1990</strong> (Suwa Seriya Ambulance), or <strong>119</strong> (Police Emergency).
    </p>
    <p style="margin:0;">
      Contact: <a href="mailto:${escapeHtml(clinicEmail)}" style="color:#1E3536;text-decoration:none;">${escapeHtml(clinicEmail)}</a> &nbsp;&middot;&nbsp; ${escapeHtml(clinicPhone)}<br />
      You are receiving this email because a request was submitted with your email address on <a href="${escapeHtml(publicSiteUrl)}" style="color:#1E3536;text-decoration:none;">${escapeHtml(publicSiteUrl.replace(/^https?:\/\//, ""))}</a>.
    </p>
  `;

  const html = wrapEmailLayout({
    preheader: `Thank you for reaching out to Nalvora. We will get back to you within 24 hours.`,
    eyebrow: isAppointment ? "Request Confirmed" : "Message Received",
    heading: isAppointment
      ? "We've Received Your Appointment Request"
      : "Thank You for Reaching Out",
    bodyHtml,
    footerHtml,
    publicSiteUrl,
  });

  const textLines = [
    `Dear ${firstName || "there"},`,
    "",
    `Thank you for reaching out to Nalvora. We have safely received your ${isAppointment ? "appointment request" : "message"}, and your inquiry is treated with strict confidentiality.`,
    "",
    `Service: ${payload.service?.trim() || "General Counseling Inquiry"}`,
    ...(readableDate ? [`Preferred Date: ${readableDate}`] : []),
    ...(payload.time?.trim() ? [`Preferred Time: ${payload.time.trim()}`] : []),
    ...(refCode ? [`Reference ID: #${refCode}`] : []),
    "",
    "What happens next:",
    "- Our care coordinator will review your request and respond within 24 hours during working hours.",
    "- Operating hours (Sri Lanka Time): Mon-Fri 8:00-19:30 | Sat 8:00-17:30 | Sun Closed",
    `- Reply to this email or contact us at ${clinicPhone} / ${clinicEmail}.`,
    "",
    "Emergency Notice: Nalvora is not a 24/7 crisis line. In Sri Lanka, call 1926 (NIMH Mental Health Helpline), 1333 (CCCline), 1990 (Suwa Seriya), or 119 (Police) for immediate assistance.",
    "",
    "Warm regards,",
    "The Nalvora Care Team",
    publicSiteUrl,
  ];

  return {
    subject,
    html,
    text: textLines.join("\n"),
  };
}
