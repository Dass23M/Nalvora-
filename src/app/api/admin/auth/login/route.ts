import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getPrisma } from "@/lib/db";
import {
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
  signAdminToken,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validators/admin";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = await checkRateLimit({
      key: `rl:admin-login:${ip}`,
      limit: 5,
      windowSeconds: 900,
    });

    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many login attempts. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials." },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;
    const prisma = getPrisma();

    let userRecord: {
      id: string;
      email: string;
      name: string;
      role: string;
      passwordHash: string;
    } | null = null;

    if (prisma) {
      try {
        userRecord = await prisma.adminUser.findUnique({ where: { email } });
      } catch {
        userRecord = null;
      }
    }

    let isValid = false;
    let sessionSubject = {
      sub: "env-admin",
      email,
      name: "Nalvora Admin",
      role: "ADMIN",
    };

    if (userRecord) {
      isValid = await bcrypt.compare(password, userRecord.passwordHash);
      sessionSubject = {
        sub: userRecord.id,
        email: userRecord.email,
        name: userRecord.name,
        role: userRecord.role,
      };
    } else {
      // Env fallback when DB is not yet seeded
      const envEmail = process.env.ADMIN_EMAIL?.trim();
      const envPassword = process.env.ADMIN_PASSWORD?.trim();
      if (envEmail && envPassword && email === envEmail && password === envPassword) {
        isValid = true;
      }
    }

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = await signAdminToken(sessionSubject);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(
      SESSION_COOKIE_NAME,
      token,
      getSessionCookieOptions()
    );
    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
