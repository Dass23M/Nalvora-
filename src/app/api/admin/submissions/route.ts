import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSubmissionsAdmin } from "@/lib/services/submission.service";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? undefined;
  const submissions = await getSubmissionsAdmin(status);

  return NextResponse.json({ submissions });
}
