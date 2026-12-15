"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1E3838] flex items-center justify-center p-5">
      <div className="bg-white w-full max-w-md p-8 sm:p-10 shadow-xl">
        <div className="text-center mb-8">
          <Image
            src="/images/nalvora-header-horizontal.png"
            alt="Nalvora"
            width={220}
            height={64}
            className="h-12 w-auto mx-auto brightness-[0.82] contrast-[1.2]"
          />
          <div className="mt-5 inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#F17C53] font-medium">
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Console</span>
          </div>
          <h1 className="mt-2 font-serif text-2xl text-[#1E3536] uppercase">
            SIGN IN TO MANAGE NALVORA
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-medium text-[#1E3536] mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hellonalvora@gmail.com"
              className="w-full border border-black/15 px-3.5 py-2.5 text-sm text-[#1E3536] focus:outline-none focus:border-[#F17C53]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-medium text-[#1E3536] mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full border border-black/15 px-3.5 py-2.5 text-sm text-[#1E3536] focus:outline-none focus:border-[#F17C53]"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F17C53] hover:bg-[#df6840] disabled:opacity-60 text-white text-sm font-medium py-3 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
