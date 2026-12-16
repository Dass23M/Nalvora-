import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSubmissionsPaginated } from "@/lib/services/submission.service";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? undefined;
  const query = searchParams.get("q") ?? undefined;
  const page = Number(searchParams.get("page") ?? "1") || 1;
  const pageSize = Number(searchParams.get("pageSize") ?? "15") || 15;

  const result = await getSubmissionsPaginated({
    status,
    query,
    page,
    pageSize,
  });

  return NextResponse.json({
    submissions: result.items,
    total: result.total,
    page: result.page,
    pageSize: result.pageSize,
    totalPages: result.totalPages,
  });
}
