import type { Metadata } from "next";
import { connection } from "next/server";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  MessagesManager,
  type SubmissionItem,
} from "@/components/admin/MessagesManager";
import { getSubmissionsPaginated } from "@/lib/services/submission.service";

export const metadata: Metadata = {
  title: "Messages & Bookings | Nalvora Admin",
  robots: { index: false, follow: false },
};

export default async function AdminMessagesPage() {
  await connection();
  const result = await getSubmissionsPaginated({ page: 1, pageSize: 15 });
  const serialized: SubmissionItem[] = result.items.map((r) => ({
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
    emailSent: r.emailSent,
    adminNotes: r.adminNotes,
    createdAt: r.createdAt.toISOString(),
  }));

  return (
    <AdminShell
      title="Messages & Bookings"
      subtitle="Manage incoming client contact requests and online counseling appointments."
    >
      <MessagesManager
        initialItems={serialized}
        initialTotal={result.total}
        initialTotalPages={result.totalPages}
      />
    </AdminShell>
  );
}
