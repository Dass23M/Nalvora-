import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  MessagesManager,
  type SubmissionItem,
} from "@/components/admin/MessagesManager";
import { getSubmissionsAdmin } from "@/lib/services/submission.service";

export const metadata: Metadata = {
  title: "Messages & Bookings | Nalvora Admin",
  robots: { index: false, follow: false },
};

async function MessagesContent() {
  await connection();
  const rows = await getSubmissionsAdmin();
  const serialized: SubmissionItem[] = rows.map((r) => ({
    id: r.id,
    fullName: r.fullName,
    email: r.email,
    phone: r.phone,
    service: r.service,
    preferredDate: r.preferredDate,
    preferredTime: r.preferredTime,
    message: r.message,
    mode: r.mode,
    status: r.status,
    adminNotes: r.adminNotes,
    createdAt: r.createdAt.toISOString(),
  }));

  return <MessagesManager initialItems={serialized} />;
}

export const instant = false;

export default function AdminMessagesPage() {
  return (
    <AdminShell
      title="Messages & Bookings"
      subtitle="Manage incoming client contact requests and online counseling appointments."
    >
      <Suspense fallback={<p className="text-sm text-[#526162]">Loading messages...</p>}>
        <MessagesContent />
      </Suspense>
    </AdminShell>
  );
}
