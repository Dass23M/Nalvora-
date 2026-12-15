import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { getSiteSettings } from "@/lib/services/settings.service";

export const metadata: Metadata = {
  title: "Website Settings | Nalvora Admin",
  robots: { index: false, follow: false },
};

async function SettingsContent() {
  await connection();
  const settings = await getSiteSettings();
  return <SettingsManager initialSettings={settings} />;
}

export const instant = false;

export default function AdminSettingsPage() {
  return (
    <AdminShell
      title="Website Settings"
      subtitle="Update contact details, opening hours, session pricing, and global SEO metadata."
    >
      <Suspense fallback={<p className="text-sm text-[#526162]">Loading settings...</p>}>
        <SettingsContent />
      </Suspense>
    </AdminShell>
  );
}
