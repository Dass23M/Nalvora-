import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Admin Console | Nalvora",
    template: "%s | Nalvora Admin",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="min-h-screen bg-[#F6F7F6] text-[#1E3536]">{children}</div>;
}
