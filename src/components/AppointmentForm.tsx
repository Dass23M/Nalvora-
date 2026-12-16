"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/data/services";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

interface AppointmentFormProps {
  mode?: "contact" | "appointment";
  title?: string;
  submitClassName?: string;
}

export function AppointmentForm({
  mode = "contact",
  title,
  submitClassName,
}: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
    website: "", // honeypot field
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileRef.current) return;
    const win = window as unknown as {
      turnstile?: {
        render: (
          el: HTMLElement,
          opts: {
            sitekey: string;
            callback: (token: string) => void;
            "expired-callback": () => void;
          }
        ) => string;
      };
    };

    const tryRender = () => {
      if (win.turnstile && turnstileRef.current && !turnstileRef.current.hasChildNodes()) {
        win.turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          callback: (token) => setTurnstileToken(token),
          "expired-callback": () => setTurnstileToken(""),
        });
      }
    };

    tryRender();
    const timer = setInterval(tryRender, 500);
    return () => clearInterval(timer);
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          mode,
          ...(TURNSTILE_SITE_KEY ? { turnstileToken } : {}),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        message: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setErrorMsg("Unable to send your request right now. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white p-8 sm:p-10 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-[#1E3838] mx-auto" />
        <h3 className="font-serif text-2xl text-[#1E3536] uppercase">
          {mode === "appointment" ? "Appointment Requested" : "Message Received"}
        </h3>
        <p className="text-sm text-[#526162] max-w-md mx-auto leading-relaxed">
          Thank you for reaching out. Our care coordinator will review your
          request and follow up with you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 inline-block bg-[#F17C53] text-white text-sm font-medium px-6 py-2.5 hover:bg-[#df6840] transition-colors"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-10 space-y-5">
      {title && (
        <h2 className="font-serif text-2xl sm:text-[28px] text-[#1E3536] uppercase tracking-wide mb-4">
          {title}
        </h2>
      )}

      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${mode}-fullName`}
            className="block text-[13px] text-[#1E3536] mb-1.5"
          >
            Full name*
          </label>
          <input
            id={`${mode}-fullName`}
            type="text"
            required
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) =>
              setFormData({ ...formData, fullName: e.target.value })
            }
            className="w-full border border-black/15 px-3.5 py-2.5 text-[13px] text-[#1E3536] placeholder:text-black/35 focus:outline-none focus:border-[#F17C53] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`${mode}-email`}
            className="block text-[13px] text-[#1E3536] mb-1.5"
          >
            Email address*
          </label>
          <input
            id={`${mode}-email`}
            type="email"
            required
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full border border-black/15 px-3.5 py-2.5 text-[13px] text-[#1E3536] placeholder:text-black/35 focus:outline-none focus:border-[#F17C53] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`${mode}-phone`}
            className="block text-[13px] text-[#1E3536] mb-1.5"
          >
            Phone number
          </label>
          <input
            id={`${mode}-phone`}
            type="tel"
            placeholder="Your contact number"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            className="w-full border border-black/15 px-3.5 py-2.5 text-[13px] text-[#1E3536] placeholder:text-black/35 focus:outline-none focus:border-[#F17C53] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`${mode}-service`}
            className="block text-[13px] text-[#1E3536] mb-1.5"
          >
            Services of interest
          </label>
          <select
            id={`${mode}-service`}
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
            className="w-full border border-black/15 px-3.5 py-2.5 text-[13px] text-[#1E3536] bg-white focus:outline-none focus:border-[#F17C53] transition-colors"
          >
            <option value="">Select...</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {mode === "appointment" && (
          <>
            <div>
              <label
                htmlFor={`${mode}-date`}
                className="block text-[13px] text-[#1E3536] mb-1.5"
              >
                Date
              </label>
              <input
                id={`${mode}-date`}
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full border border-black/15 px-3.5 py-2.5 text-[13px] text-[#1E3536] focus:outline-none focus:border-[#F17C53] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor={`${mode}-time`}
                className="block text-[13px] text-[#1E3536] mb-1.5"
              >
                Time
              </label>
              <input
                id={`${mode}-time`}
                type="time"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
                className="w-full border border-black/15 px-3.5 py-2.5 text-[13px] text-[#1E3536] focus:outline-none focus:border-[#F17C53] transition-colors"
              />
            </div>
          </>
        )}
      </div>

      <div>
        <label
          htmlFor={`${mode}-message`}
          className="block text-[13px] text-[#1E3536] mb-1.5"
        >
          How Can We Help?
        </label>
        <textarea
          id={`${mode}-message`}
          rows={4}
          placeholder="Tell us what support you need..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full border border-black/15 px-3.5 py-2.5 text-[13px] text-[#1E3536] placeholder:text-black/35 focus:outline-none focus:border-[#F17C53] transition-colors resize-y"
        />
      </div>

      {TURNSTILE_SITE_KEY && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
          />
          <div ref={turnstileRef} />
        </>
      )}

      {status === "error" && (
        <p role="alert" className="text-xs text-red-600">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={
          submitClassName ||
          "w-full bg-[#F7B69E] hover:bg-[#F17C53] disabled:opacity-60 text-white text-[14px] font-medium py-3.5 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        }
      >
        {status === "submitting" && (
          <Loader2 className="w-4 h-4 animate-spin" />
        )}
        {status === "submitting" ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}
