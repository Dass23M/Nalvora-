import { describe, expect, it } from "vitest";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

describe("Rate Limiter", () => {
  it("allows requests within limit and blocks once exceeded", async () => {
    const key = `test-rl-${Date.now()}`;
    const r1 = await checkRateLimit({ key, limit: 2, windowSeconds: 60 });
    const r2 = await checkRateLimit({ key, limit: 2, windowSeconds: 60 });
    const r3 = await checkRateLimit({ key, limit: 2, windowSeconds: 60 });

    expect(r1.allowed).toBe(true);
    expect(r1.remaining).toBe(1);
    expect(r2.allowed).toBe(true);
    expect(r2.remaining).toBe(0);
    expect(r3.allowed).toBe(false);
    expect(r3.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("extracts client IP from x-forwarded-for", () => {
    const req = new Request("https://nalvora.vercel.app/api/contact", {
      headers: { "x-forwarded-for": "203.0.113.10, 10.0.0.1" },
    });
    expect(getClientIp(req)).toBe("203.0.113.10");
  });
});
