const RESEND_API_URL = "https://api.resend.com/emails";
const DEFAULT_SANDBOX_FROM = "onboarding@resend.dev";

export interface SendEmailInput {
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}

export interface SendEmailResult {
  ok: boolean;
  id?: string;
  status?: number;
  error?: string;
}

export function getConfiguredFromEmail(): string {
  const raw = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!raw) return DEFAULT_SANDBOX_FROM;
  // Format bare email address with display name for better inbox trust
  if (!raw.includes("<") && raw.includes("@")) {
    return `Nalvora <${raw}>`;
  }
  return raw;
}

/**
 * Returns true when a verified custom domain sender is configured
 * (i.e. not Resend's sandbox onboarding@resend.dev address).
 */
export function isCustomSenderConfigured(fromAddress: string): boolean {
  const normalized = fromAddress.trim().toLowerCase();
  if (!normalized || !normalized.includes("@")) return false;
  return !normalized.includes("resend.dev");
}

export async function sendResendEmail(
  apiKey: string,
  input: SendEmailInput
): Promise<SendEmailResult> {
  try {
    const res = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: input.from,
        to: input.to,
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
        subject: input.subject,
        html: input.html,
        text: input.text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      return {
        ok: false,
        status: res.status,
        error: errorText || `Resend returned HTTP ${res.status}`,
      };
    }

    const data = (await res.json().catch(() => ({}))) as { id?: string };
    return {
      ok: true,
      id: data.id,
      status: res.status,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error sending email",
    };
  }
}
