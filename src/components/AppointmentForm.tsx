"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/data/services";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface AppointmentFormProps {
  mode?: "contact" | "appointment";
  title?: string;
  submitClassName?: string;
}

type FormField =
  | "fullName"
  | "email"
  | "phone"
  | "service"
  | "date"
  | "time"
  | "message";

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
  const [errors, setErrors] = useState<Partial<Record<FormField, string>>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<HTMLDivElement | null>(null);

  const isFormComplete =
    formData.fullName.trim().length > 0 &&
    EMAIL_REGEX.test(formData.email.trim()) &&
    formData.phone.trim().length > 0 &&
    formData.service.trim().length > 0 &&
    formData.message.trim().length > 0 &&
    (mode !== "appointment" ||
      (formData.date.trim().length > 0 && formData.time.trim().length > 0));

  const validateForm = (): Partial<Record<FormField, string>> => {
    const nextErrors: Partial<Record<FormField, string>> = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    }
    if (!formData.service.trim()) {
      nextErrors.service = "Please select a service.";
    }
    if (mode === "appointment") {
      if (!formData.date.trim()) {
        nextErrors.date = "Please choose a preferred date.";
      }
      if (!formData.time.trim()) {
        nextErrors.time = "Please choose a preferred time.";
      }
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Please tell us how we can help.";
    }
    return nextErrors;
  };

  const handleFieldChange = (field: FormField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      if (Object.keys(next).length === 0 && status === "error") {
        setStatus("idle");
        setErrorMsg("");
      }
      return next;
    });
  };

  const getFieldClassName = (field: FormField, extra = "") =>
    `w-full border px-3.5 py-2.5 text-[13px] text-[#1E3536] placeholder:text-black/35 focus:outline-none transition-colors ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-black/15 focus:border-[#F17C53]"
    } ${extra}`.trim();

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

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setErrorMsg("Please fill in all highlighted fields before submitting.");
      return;
    }

    setErrors({});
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
      setErrors({});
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
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white p-6 sm:p-10 space-y-5"
    >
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
            aria-invalid={Boolean(errors.fullName)}
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) => handleFieldChange("fullName", e.target.value)}
            className={getFieldClassName("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-[11.5px] text-red-600">{errors.fullName}</p>
          )}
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
            aria-invalid={Boolean(errors.email)}
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            className={getFieldClassName("email")}
          />
          {errors.email && (
            <p className="mt-1 text-[11.5px] text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${mode}-phone`}
            className="block text-[13px] text-[#1E3536] mb-1.5"
          >
            Phone number*
          </label>
          <input
            id={`${mode}-phone`}
            type="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            placeholder="Your contact number"
            value={formData.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            className={getFieldClassName("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-[11.5px] text-red-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${mode}-service`}
            className="block text-[13px] text-[#1E3536] mb-1.5"
          >
            Services of interest*
          </label>
          <select
            id={`${mode}-service`}
            required
            aria-invalid={Boolean(errors.service)}
            value={formData.service}
            onChange={(e) => handleFieldChange("service", e.target.value)}
            className={getFieldClassName("service", "bg-white")}
          >
            <option value="">Select...</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 text-[11.5px] text-red-600">{errors.service}</p>
          )}
        </div>

        {mode === "appointment" && (
          <>
            <div>
              <label
                htmlFor={`${mode}-date`}
                className="block text-[13px] text-[#1E3536] mb-1.5"
              >
                Date*
              </label>
              <input
                id={`${mode}-date`}
                type="date"
                required
                aria-invalid={Boolean(errors.date)}
                value={formData.date}
                onChange={(e) => handleFieldChange("date", e.target.value)}
                className={getFieldClassName("date")}
              />
              {errors.date && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.date}</p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${mode}-time`}
                className="block text-[13px] text-[#1E3536] mb-1.5"
              >
                Time*
              </label>
              <input
                id={`${mode}-time`}
                type="time"
                required
                aria-invalid={Boolean(errors.time)}
                value={formData.time}
                onChange={(e) => handleFieldChange("time", e.target.value)}
                className={getFieldClassName("time")}
              />
              {errors.time && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.time}</p>
              )}
            </div>
          </>
        )}
      </div>

      <div>
        <label
          htmlFor={`${mode}-message`}
          className="block text-[13px] text-[#1E3536] mb-1.5"
        >
          How Can We Help?*
        </label>
        <textarea
          id={`${mode}-message`}
          rows={4}
          required
          aria-invalid={Boolean(errors.message)}
          placeholder="Tell us what support you need..."
          value={formData.message}
          onChange={(e) => handleFieldChange("message", e.target.value)}
          className={getFieldClassName("message", "resize-y")}
        />
        {errors.message && (
          <p className="mt-1 text-[11.5px] text-red-600">{errors.message}</p>
        )}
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
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
        >
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={
          submitClassName ||
          `w-full disabled:opacity-60 text-[14px] font-medium py-3.5 transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer ${
            isFormComplete
              ? "bg-[#F17C53] hover:bg-[#df6840] text-white shadow-sm"
              : "bg-[#F7B69E] hover:bg-[#f2a488] text-white/90"
          }`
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
