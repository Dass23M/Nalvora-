"use client";

import { useState } from "react";
import { Mail, Phone, Search, Trash2, CheckCircle2 } from "lucide-react";

export interface SubmissionItem {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  service: string | null;
  preferredDate: string | null;
  preferredTime: string | null;
  message: string | null;
  mode: "CONTACT" | "APPOINTMENT";
  status: "NEW" | "CONTACTED" | "SCHEDULED" | "ARCHIVED";
  adminNotes: string | null;
  createdAt: string;
}

const statuses: SubmissionItem["status"][] = [
  "NEW",
  "CONTACTED",
  "SCHEDULED",
  "ARCHIVED",
];

export function MessagesManager({
  initialItems,
}: {
  initialItems: SubmissionItem[];
}) {
  const [items, setItems] = useState<SubmissionItem[]>(initialItems);
  const [filter, setFilter] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<SubmissionItem | null>(
    initialItems[0] ?? null
  );
  const [notes, setNotes] = useState(initialItems[0]?.adminNotes || "");
  const [status, setStatus] = useState<SubmissionItem["status"]>(
    initialItems[0]?.status || "NEW"
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  const filtered = items.filter((item) => {
    const matchesStatus = filter === "ALL" || item.status === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.fullName.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      (item.service || "").toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleSelect = (item: SubmissionItem) => {
    setSelected(item);
    setNotes(item.adminNotes || "");
    setStatus(item.status);
    setFeedback("");
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    setFeedback("");

    try {
      const res = await fetch(`/api/admin/submissions/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, adminNotes: notes }),
      });

      if (!res.ok) {
        setFeedback("Failed to update inquiry.");
        setSaving(false);
        return;
      }

      const updated = items.map((it) =>
        it.id === selected.id ? { ...it, status, adminNotes: notes } : it
      );
      setItems(updated);
      setSelected({ ...selected, status, adminNotes: notes });
      setFeedback("Saved changes.");
    } catch {
      setFeedback("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this inquiry permanently?")) return;
    const res = await fetch(`/api/admin/submissions/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const remaining = items.filter((it) => it.id !== id);
      setItems(remaining);
      if (selected?.id === id) {
        setSelected(remaining[0] ?? null);
        setNotes(remaining[0]?.adminNotes || "");
        setStatus(remaining[0]?.status || "NEW");
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="bg-white p-4 border border-black/10 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {["ALL", ...statuses].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                filter === st
                  ? "bg-[#1E3838] text-white"
                  : "bg-[#FAF5DC]/60 text-[#1E3536] hover:bg-[#EFE096]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#526162] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search name, email, service..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border border-black/15 pl-9 pr-3 py-2 text-xs text-[#1E3536] focus:outline-none focus:border-[#F17C53]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="lg:col-span-5 bg-white border border-black/10 divide-y divide-black/10 max-h-[650px] overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="p-6 text-sm text-[#526162]">
              No matching client inquiries found.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className={`w-full text-left p-4 transition-colors cursor-pointer ${
                  selected?.id === item.id
                    ? "bg-[#FCE1D6]/50 border-l-4 border-[#F17C53]"
                    : "hover:bg-[#FAF5DC]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-sm text-[#1E3536]">
                    {item.fullName}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 bg-[#FAF5DC] text-[#1E3536] uppercase font-medium">
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-[#526162] mt-0.5">{item.email}</p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-[#526162]">
                  <span>{item.service || item.mode}</span>
                  <span>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-7 bg-white border border-black/10 p-6 sm:p-8">
          {!selected ? (
            <p className="text-sm text-[#526162]">
              Select an inquiry from the list to view details.
            </p>
          ) : (
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#F17C53] font-medium">
                    {selected.mode} REQUEST
                  </span>
                  <h2 className="font-serif text-2xl text-[#1E3536] mt-1">
                    {selected.fullName}
                  </h2>
                  <p className="text-xs text-[#526162] mt-1">
                    Submitted on{" "}
                    {new Date(selected.createdAt).toLocaleString()}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="text-xs text-red-600 hover:text-red-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-[#526162]">Email</p>
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex items-center gap-1.5 text-[#1E3536] hover:text-[#F17C53] underline mt-0.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {selected.email}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-[#526162]">Phone</p>
                  {selected.phone ? (
                    <a
                      href={`tel:${selected.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 text-[#1E3536] hover:text-[#F17C53] underline mt-0.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {selected.phone}
                    </a>
                  ) : (
                    <p className="text-[#526162] mt-0.5">Not provided</p>
                  )}
                </div>

                <div>
                  <p className="text-xs text-[#526162]">Service of Interest</p>
                  <p className="text-[#1E3536] mt-0.5">
                    {selected.service || "General Inquiry"}
                  </p>
                </div>

                {(selected.preferredDate || selected.preferredTime) && (
                  <div>
                    <p className="text-xs text-[#526162]">Preferred Slot</p>
                    <p className="text-[#1E3536] mt-0.5">
                      {selected.preferredDate || "—"}{" "}
                      {selected.preferredTime ? `at ${selected.preferredTime}` : ""}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs text-[#526162] mb-1.5">Client Message</p>
                <div className="bg-[#FAF5DC]/50 p-4 text-sm text-[#1E3536] leading-relaxed whitespace-pre-line">
                  {selected.message || "No message entered."}
                </div>
              </div>

              <div className="border-t border-black/10 pt-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#1E3536] mb-1.5">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value as SubmissionItem["status"])
                    }
                    className="w-full sm:w-56 border border-black/15 px-3 py-2 text-sm text-[#1E3536] bg-white focus:outline-none focus:border-[#F17C53]"
                  >
                    {statuses.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1E3536] mb-1.5">
                    Internal Admin Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add follow-up notes, scheduled Zoom/Meet link, or payment status..."
                    className="w-full border border-black/15 px-3.5 py-2.5 text-sm text-[#1E3536] focus:outline-none focus:border-[#F17C53]"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-[#F17C53] hover:bg-[#df6840] disabled:opacity-60 text-white text-sm font-medium px-6 py-2.5 transition-colors cursor-pointer"
                  >
                    {saving ? "Saving..." : "Save Update"}
                  </button>
                  {feedback && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#1E3838]">
                      <CheckCircle2 className="w-4 h-4" />
                      {feedback}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
