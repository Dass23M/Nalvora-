import { describe, expect, it } from "vitest";
import {
  buildAdminNotificationEmail,
  buildUserConfirmationEmail,
  escapeHtml,
  sanitizeHeaderValue,
} from "@/lib/email/templates";
import { isCustomSenderConfigured } from "@/lib/email/resend";

describe("Nalvora Email Templates & Helpers", () => {
  it("escapes HTML special characters to prevent XSS", () => {
    expect(escapeHtml(`<script>alert("x&y")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&amp;y&quot;)&lt;/script&gt;"
    );
  });

  it("strips CRLF characters from email headers", () => {
    expect(sanitizeHeaderValue("Jane\r\nBcc: evil@example.com")).toBe(
      "Jane Bcc: evil@example.com"
    );
  });

  it("detects verified custom domain sender vs resend sandbox", () => {
    expect(isCustomSenderConfigured("onboarding@resend.dev")).toBe(false);
    expect(isCustomSenderConfigured("Nalvora <hello@nalvoracare.com>")).toBe(
      true
    );
    expect(isCustomSenderConfigured("hello@nalvoracare.com")).toBe(true);
    expect(isCustomSenderConfigured("")).toBe(false);
  });

  it("builds branded admin notification email with escaped content", () => {
    const email = buildAdminNotificationEmail({
      fullName: "Nimal <Perera>",
      email: "nimal@example.com",
      phone: "+94 77 123 4567",
      service: "Individual Therapy",
      date: "2026-12-30",
      time: "14:30",
      message: "Line 1\n<img src=x onerror=alert(1)>",
      mode: "appointment",
      submissionId: "cm4abc1234567890",
      siteUrl: "http://localhost:3000",
    });

    expect(email.subject).toContain("New Appointment Request");
    expect(email.subject).not.toContain("\n");
    expect(email.html).toContain("https://nalvoracare.com/images/nalvora-header-horizontal.png");
    expect(email.html).toContain("Nimal &lt;Perera&gt;");
    expect(email.html).not.toContain("<img src=x");
    expect(email.html).toContain("December 30, 2026");
    expect(email.html).toContain("#34567890");
    expect(email.text).toContain("Preferred Date: December 30, 2026");
  });

  it("builds branded user confirmation email with crisis helpline footer", () => {
    const email = buildUserConfirmationEmail({
      fullName: "Kavindi Silva",
      email: "kavindi@example.com",
      service: "Family Therapy",
      mode: "contact",
      submissionId: "cm4xyz9876543210",
      siteUrl: "https://nalvoracare.com",
    });

    expect(email.subject).toBe(
      "Thank you for contacting Nalvora — We received your message"
    );
    expect(email.html).toContain("Dear <strong>Kavindi</strong>");
    expect(email.html).toContain("Family Therapy");
    expect(email.html).toContain("1926");
    expect(email.html).toContain("1333");
    expect(email.text).toContain("1926");
    expect(email.text).toContain("Reference ID: #76543210");
  });
});
