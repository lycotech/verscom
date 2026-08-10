"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Building2, Check, Loader2, Save } from "lucide-react";
import { cn } from "@/lib/utils";

type Subsidiary = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  focusTitle: string;
  services: string[];
  goal: string;
  image: string;
};

type FormState = Omit<Subsidiary, "slug" | "services"> & {
  services: string;
};

const emptyForm: FormState = {
  name: "",
  tagline: "",
  category: "",
  description: "",
  focusTitle: "",
  services: "",
  goal: "",
  image: "",
};

export default function SubsidiariesManager() {
  const searchParams = useSearchParams();
  const [subsidiaries, setSubsidiaries] = useState<Subsidiary[]>([]);
  const [selectedSlug, setSelectedSlug] = useState("");
  const [form, setForm] = useState<FormState>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [adminKey, setAdminKey] = useState("");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  const toFormState = (subsidiary: Subsidiary): FormState => ({
    name: subsidiary.name,
    tagline: subsidiary.tagline,
    category: subsidiary.category,
    description: subsidiary.description,
    focusTitle: subsidiary.focusTitle,
    services: subsidiary.services.join("\n"),
    goal: subsidiary.goal,
    image: subsidiary.image,
  });

  const onSelectSlug = (slug: string, items: Subsidiary[] = subsidiaries) => {
    setSelectedSlug(slug);
    const subsidiary = items.find((item) => item.slug === slug);
    setForm(subsidiary ? toFormState(subsidiary) : emptyForm);
    setImageFile(null);
    setStatus("");
  };

  useEffect(() => {
    const fetchSubsidiaries = async () => {
      const response = await fetch("/api/subsidiaries");
      const data = (await response.json()) as { subsidiaries: Subsidiary[] };
      setSubsidiaries(data.subsidiaries);

      if (data.subsidiaries.length > 0) {
        const requestedSlug = searchParams.get("slug");
        const initial =
          data.subsidiaries.find((item) => item.slug === requestedSlug) ?? data.subsidiaries[0];
        setSelectedSlug(initial.slug);
        setForm(toFormState(initial));
      }
    };

    fetchSubsidiaries().catch(() => {
      setStatus("Could not load subsidiaries.");
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onFieldChange = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const onSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedSlug) {
      return;
    }

    setSaving(true);
    setStatus("");

    const payload = new FormData();
    payload.set("name", form.name);
    payload.set("tagline", form.tagline);
    payload.set("category", form.category);
    payload.set("description", form.description);
    payload.set("focusTitle", form.focusTitle);
    payload.set("services", form.services);
    payload.set("goal", form.goal);
    payload.set("image", form.image);

    if (imageFile) {
      payload.set("imageFile", imageFile);
    }

    const response = await fetch(`/api/subsidiaries/${selectedSlug}`, {
      method: "PUT",
      headers: adminKey ? { "x-admin-key": adminKey } : undefined,
      body: payload,
    });

    if (!response.ok) {
      setStatus(response.status === 401 ? "Unauthorized. Check your admin key." : "Save failed.");
      setSaving(false);
      return;
    }

    const data = (await response.json()) as { subsidiary: Subsidiary };
    setSubsidiaries((current) =>
      current.map((item) => (item.slug === selectedSlug ? data.subsidiary : item))
    );

    setForm(toFormState(data.subsidiary));
    setImageFile(null);
    setStatus("Changes saved successfully.");
    setSaving(false);
  };

  const selected = subsidiaries.find((item) => item.slug === selectedSlug);

  return (
    <div className="grid lg:grid-cols-[320px_1fr] gap-6 items-start">
      {/* Record list */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-[#0a192f]">Records ({subsidiaries.length})</h2>
        </div>
        <ul className="divide-y divide-gray-100 max-h-[70vh] overflow-y-auto">
          {subsidiaries.map((item) => {
            const isActive = item.slug === selectedSlug;
            return (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => onSelectSlug(item.slug)}
                  className={cn(
                    "w-full flex items-center gap-3 px-5 py-3.5 text-left transition-colors border-l-2",
                    isActive
                      ? "bg-[#0a192f]/[0.04] border-[#d4af37]"
                      : "border-transparent hover:bg-[#f8fafc]"
                  )}
                >
                  <span
                    className={cn(
                      "flex items-center justify-center h-9 w-9 rounded-lg shrink-0",
                      isActive ? "bg-[#0a192f] text-white" : "bg-gray-100 text-gray-400"
                    )}
                  >
                    <Building2 size={16} />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block text-sm font-medium truncate",
                        isActive ? "text-[#0a192f]" : "text-gray-700"
                      )}
                    >
                      {item.name}
                    </span>
                    <span className="block text-xs text-gray-400 truncate">{item.category}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Editor */}
      <form
        onSubmit={onSave}
        className="bg-white border border-gray-200 rounded-xl overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-10">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-400">Editing</p>
            <h2 className="font-serif text-lg font-bold text-[#0a192f] truncate">
              {selected?.name ?? "Select a subsidiary"}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {status ? (
              <span
                className={cn(
                  "flex items-center gap-1.5 text-xs font-medium",
                  status.includes("success") ? "text-emerald-600" : "text-red-600"
                )}
              >
                {status.includes("success") ? <Check size={14} /> : null}
                {status}
              </span>
            ) : null}
            <button
              type="submit"
              disabled={saving || !selectedSlug}
              className="inline-flex items-center gap-2 bg-[#0a192f] text-white text-sm font-medium px-5 py-2.5 rounded-md hover:bg-[#0a192f]/90 disabled:opacity-60 transition-colors"
            >
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          <section className="space-y-4">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              Admin Access
            </p>
            <div>
              <label htmlFor="adminKey" className="block text-sm font-semibold text-[#0a192f] mb-2">
                Admin API Key
                <span className="text-gray-400 font-normal"> (optional unless ADMIN_API_KEY is set)</span>
              </label>
              <input
                id="adminKey"
                type="password"
                value={adminKey}
                onChange={(event) => setAdminKey(event.target.value)}
                className="w-full max-w-sm border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]/40 focus:border-[#d4af37]"
                placeholder="Enter key if configured"
              />
            </div>
          </section>

          <section className="space-y-4">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              Basic Information
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-[#0a192f] mb-2" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  value={form.name}
                  onChange={(event) => onFieldChange("name", event.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]/40 focus:border-[#d4af37]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0a192f] mb-2" htmlFor="category">
                  Category
                </label>
                <input
                  id="category"
                  value={form.category}
                  onChange={(event) => onFieldChange("category", event.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]/40 focus:border-[#d4af37]"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0a192f] mb-2" htmlFor="tagline">
                Tagline
              </label>
              <input
                id="tagline"
                value={form.tagline}
                onChange={(event) => onFieldChange("tagline", event.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]/40 focus:border-[#d4af37]"
              />
            </div>
          </section>

          <section className="space-y-4">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              Content
            </p>
            <div>
              <label className="block text-sm font-semibold text-[#0a192f] mb-2" htmlFor="description">
                Description
              </label>
              <textarea
                id="description"
                rows={4}
                value={form.description}
                onChange={(event) => onFieldChange("description", event.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]/40 focus:border-[#d4af37]"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-[#0a192f] mb-2" htmlFor="focusTitle">
                  Focus Section Title
                </label>
                <input
                  id="focusTitle"
                  value={form.focusTitle}
                  onChange={(event) => onFieldChange("focusTitle", event.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]/40 focus:border-[#d4af37]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0a192f] mb-2" htmlFor="goal">
                  Goal Statement
                </label>
                <input
                  id="goal"
                  value={form.goal}
                  onChange={(event) => onFieldChange("goal", event.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]/40 focus:border-[#d4af37]"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0a192f] mb-2" htmlFor="services">
                Services / Features
                <span className="text-gray-400 font-normal"> (one per line)</span>
              </label>
              <textarea
                id="services"
                rows={8}
                value={form.services}
                onChange={(event) => onFieldChange("services", event.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#d4af37]/40 focus:border-[#d4af37]"
              />
            </div>
          </section>

          <section className="space-y-4">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              Media
            </p>
            <div className="grid md:grid-cols-[1fr_1fr_auto] gap-5 items-start">
              <div>
                <label className="block text-sm font-semibold text-[#0a192f] mb-2" htmlFor="image">
                  Hero Image URL
                </label>
                <input
                  id="image"
                  value={form.image}
                  onChange={(event) => onFieldChange("image", event.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]/40 focus:border-[#d4af37]"
                  placeholder="https://... or /uploads/..."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0a192f] mb-2" htmlFor="imageFile">
                  Or Upload New Image
                </label>
                <input
                  id="imageFile"
                  type="file"
                  accept="image/*"
                  onChange={(event) => setImageFile(event.target.files?.[0] ?? null)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white file:mr-3 file:py-1 file:px-2 file:rounded file:border-0 file:bg-gray-100 file:text-xs"
                />
              </div>
              {form.image ? (
                <div className="relative h-16 w-24 rounded-md overflow-hidden border border-gray-200 shrink-0">
                  <Image src={form.image} alt="Preview" fill className="object-cover" unoptimized />
                </div>
              ) : null}
            </div>
          </section>
        </div>
      </form>
    </div>
  );
}
