import { NextResponse } from "next/server";
import { getPrisma, isDatabaseConfigured } from "@/lib/db";

export async function GET() {
  const timestamp = new Date().toISOString();

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        status: "ok",
        database: "not_configured",
        timestamp,
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json(
      {
        status: "degraded",
        database: "error",
        timestamp,
      },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json(
      {
        status: "ok",
        database: "connected",
        timestamp,
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (err) {
    console.error("Health check DB error:", err);
    return NextResponse.json(
      {
        status: "degraded",
        database: "error",
        timestamp,
      },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
