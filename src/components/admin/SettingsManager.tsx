"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { DynamicSiteSettings } from "@/lib/services/settings.service";

export function SettingsManager({
  initialSettings,
}: {
  initialSettings: DynamicSiteSettings;
}) {
  const [form, setForm] = useState<DynamicSiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update settings.");
        setSaving(false);
        return;
      }

      setSuccess("Website settings saved and live cache revalidated.");
    } catch {
      setError("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const updatePlan = (
    idx: number,
    field: "name" | "price" | "usdEquivalent" | "period",
    value: string
  ) => {
    const next = [...form.pricingPlans];
    next[idx] = { ...next[idx], [field]: value };
    setForm({ ...form, pricingPlans: next });
  };

  const updateHour = (idx: number, field: "label" | "value", value: string) => {
    const next = [...form.openingHours];
    next[idx] = { ...next[idx], [field]: value };
    setForm({ ...form, openingHours: next });
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {/* Brand & Global SEO */}
      <section className="bg-white border border-black/10 p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-xl text-[#1E3536] uppercase border-b border-black/10 pb-3">
          Brand &amp; Global SEO Metadata
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Brand Name
            </label>
            <input
              type="text"
              required
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="w-full border border-black/15 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Tagline
            </label>
            <input
              type="text"
              required
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full border border-black/15 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#1E3536] mb-1">
            Default SEO Title ({form.seoTitle.length}/90)
          </label>
          <input
            type="text"
            required
            maxLength={90}
            value={form.seoTitle}
            onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
            className="w-full border border-black/15 px-3.5 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#1E3536] mb-1">
            Default SEO Meta Description ({form.seoDescription.length}/220)
          </label>
          <textarea
            rows={3}
            required
            maxLength={220}
            value={form.seoDescription}
            onChange={(e) =>
              setForm({ ...form, seoDescription: e.target.value })
            }
            className="w-full border border-black/15 px-3.5 py-2 text-sm"
          />
        </div>
      </section>

      {/* Contact, Location & Hours */}
      <section className="bg-white border border-black/10 p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-xl text-[#1E3536] uppercase border-b border-black/10 pb-3">
          Contact, Telehealth Location &amp; Hours
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Phone Number
            </label>
            <input
              type="text"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border border-black/15 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-black/15 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#1E3536] mb-1">
            Location / Session Mode Text
          </label>
          <textarea
            rows={2}
            required
            value={form.locationText}
            onChange={(e) => setForm({ ...form, locationText: e.target.value })}
            className="w-full border border-black/15 px-3.5 py-2 text-sm"
          />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium text-[#1E3536]">Opening Hours</p>
          {form.openingHours.map((hr, idx) => (
            <div key={idx} className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={hr.label}
                onChange={(e) => updateHour(idx, "label", e.target.value)}
                className="border border-black/15 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={hr.value}
                onChange={(e) => updateHour(idx, "value", e.target.value)}
                className="border border-black/15 px-3 py-2 text-xs"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="bg-white border border-black/10 p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-xl text-[#1E3536] uppercase border-b border-black/10 pb-3">
          Session Pricing (LKR &amp; USD)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {form.pricingPlans.map((plan, idx) => (
            <div key={idx} className="bg-[#FAF5DC]/50 p-4 space-y-3">
              <div>
                <label className="block text-[11px] text-[#526162]">
                  Plan Name
                </label>
                <input
                  type="text"
                  value={plan.name}
                  onChange={(e) => updatePlan(idx, "name", e.target.value)}
                  className="w-full border border-black/15 bg-white px-2.5 py-1.5 text-xs mt-1"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#526162]">
                  LKR Price
                </label>
                <input
                  type="text"
                  value={plan.price}
                  onChange={(e) => updatePlan(idx, "price", e.target.value)}
                  className="w-full border border-black/15 bg-white px-2.5 py-1.5 text-xs mt-1"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#526162]">
                  USD Equivalent
                </label>
                <input
                  type="text"
                  value={plan.usdEquivalent}
                  onChange={(e) =>
                    updatePlan(idx, "usdEquivalent", e.target.value)
                  }
                  className="w-full border border-black/15 bg-white px-2.5 py-1.5 text-xs mt-1"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hero & About Banner Copy */}
      <section className="bg-white border border-black/10 p-6 sm:p-8 space-y-4">
        <h2 className="font-serif text-xl text-[#1E3536] uppercase border-b border-black/10 pb-3">
          Hero &amp; Mission Copy
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Years of Experience
            </label>
            <input
              type="text"
              value={form.yearsExperience}
              onChange={(e) =>
                setForm({ ...form, yearsExperience: e.target.value })
              }
              className="w-full border border-black/15 px-3 py-2 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Hero Subtitle
            </label>
            <input
              type="text"
              value={form.heroSubtitle}
              onChange={(e) =>
                setForm({ ...form, heroSubtitle: e.target.value })
              }
              className="w-full border border-black/15 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#1E3536] mb-1">
            About Banner Heading
          </label>
          <input
            type="text"
            value={form.aboutBannerHeading}
            onChange={(e) =>
              setForm({ ...form, aboutBannerHeading: e.target.value })
            }
            className="w-full border border-black/15 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#1E3536] mb-1">
            About Banner Body
          </label>
          <textarea
            rows={3}
            value={form.aboutBannerBody}
            onChange={(e) =>
              setForm({ ...form, aboutBannerBody: e.target.value })
            }
            className="w-full border border-black/15 px-3 py-2 text-sm"
          />
        </div>
      </section>

      {error && <p className="text-xs text-red-600">{error}</p>}
      {success && (
        <p className="inline-flex items-center gap-1.5 text-xs text-[#1E3838]">
          <CheckCircle2 className="w-4 h-4" />
          {success}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={saving}
          className="bg-[#F17C53] hover:bg-[#df6840] disabled:opacity-60 text-white text-sm font-medium px-8 py-3 transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
          {saving ? "Saving Settings..." : "Save Website Settings"}
        </button>
      </div>
    </form>
  );
}
