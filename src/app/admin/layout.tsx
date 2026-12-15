import { Suspense, type ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F5F0] flex items-center justify-center text-sm text-[#526162]">
          Loading Nalvora Admin...
        </div>
      }
    >
      {children}
    </Suspense>
  );
}
