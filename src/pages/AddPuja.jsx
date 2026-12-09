import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CircleExclamationPoint,
  Eye,
  Info,
  Package,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";
import PujaPhotosSection from "../components/PujaPhotosSection.jsx";
import PujaSectionHeader from "../components/PujaSectionHeader.jsx";
import {
  defaultPujaPhotos,
  defaultPujaSamagri,
} from "../data/pujaDetailsDefaults.js";

const inputClass =
  "w-full rounded-xl border border-temple-border-soft bg-white px-3.5 py-3 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/50";
const labelClass = "mb-1.5 block text-xs font-medium text-temple-brown";

function Field({ label, hint, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-center justify-between gap-3">
        <span className={labelClass}>{label}</span>
        {hint && <span className="text-[11px] text-temple-brown">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

function createNewPuja() {
  return {
    name: "",
    category: "",
    price: "",
    feeNote: "",
    active: true,
    icon: "flame",
    description: "",
    longDescription: "",
    ritualType: "Maha Abhishekham",
    duration: "45 Minutes",
    detailLocation: "Main Garbhagriha",
    samagri: [...defaultPujaSamagri],
    photos: defaultPujaPhotos.map((photo) => ({ ...photo })),
  };
}

function Feature({ icon: Icon, title, description }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-temple-gray p-4">
      <Icon size={19} className="shrink-0 text-temple-gold-dark" />
      <div>
        <p className="text-xs font-semibold text-temple-ink">{title}</p>
        <p className="mt-1 text-xs text-temple-brown">{description}</p>
      </div>
    </div>
  );
}

export default function AddPuja({ pujas = [], setPujas }) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState(createNewPuja);
  const [newSamagri, setNewSamagri] = useState("");
  const categories = [
    ...new Set(pujas.map((puja) => puja.category).filter(Boolean)),
  ];

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function updatePhotos(photos) {
    update("photos", photos);
  }

  function addPhotos(event) {
    const files = Array.from(event.target.files || []);
    const additions = files.map((file) => ({
      title: file.name.replace(/\.[^.]+$/, ""),
      description: "",
      src: URL.createObjectURL(file),
    }));
    update("photos", [...draft.photos, ...additions]);
    event.target.value = "";
  }

  function addSamagri() {
    const value = newSamagri.trim();
    if (!value) return;
    update("samagri", [...draft.samagri, value]);
    setNewSamagri("");
  }

  function save(event) {
    event.preventDefault();
    const newPuja = {
      ...draft,
      id: Date.now(),
      price: Number(draft.price),
      description: draft.longDescription.trim(),
    };
    setPujas((current) => [...current, newPuja]);
    navigate("/puja");
  }

  function cancel() {
    navigate("/puja");
  }

  return (
    <main className="px-5 pb-8 pt-5 sm:px-7">
      <button
        type="button"
        onClick={cancel}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-temple-gold-dark hover:text-temple-ink"
      >
        <ArrowLeft size={18} /> Back to Puja Management
      </button>

      <form onSubmit={save} className="space-y-5">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
              Add New Puja
            </h1>
            <p className="mt-1 text-xs text-temple-brown sm:text-sm">
              Add a new puja service offered by your temple.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={cancel}
              className="rounded-xl border border-temple-border-soft bg-white px-4 py-2 text-xs font-semibold text-temple-ink"
            >
              Cancel
            </button>
            <PrimaryActionButton type="submit" icon={Check}>
              Save Puja
            </PrimaryActionButton>
          </div>
        </header>

        <section className="temple-card p-5 sm:p-6">
          <PujaSectionHeader
            icon={Info}
            step="STEP 1"
            title="Puja Information"
            subtitle="Basic setup and devotee booking information."
            action={
              <span className="inline-flex items-center gap-2 rounded-xl bg-temple-gray px-3 py-2 text-xs font-semibold text-temple-gold-dark">
                <ShieldCheck size={16} />
                Mandir Certified Puja
              </span>
            }
          />
          <div className="grid gap-5 border-t border-temple-border-soft pt-6 md:grid-cols-2">
            <Field label="Puja Name *">
              <input
                required
                autoFocus
                className={inputClass}
                placeholder="e.g., Satyanarayan Maha Puja, Rudrabhishek..."
                value={draft.name}
                onChange={(event) => update("name", event.target.value)}
              />
            </Field>
            <Field label="Puja Category *">
              <select
                required
                className={inputClass}
                value={draft.category}
                onChange={(event) => update("category", event.target.value)}
              >
                <option value="">Select puja ritual category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
                {!categories.includes("Special Puja") && (
                  <option value="Special Puja">Special Puja</option>
                )}
              </select>
            </Field>
            <Field
              label="Puja Price (₹) *"
              hint="Recommended standard offering for family sankalp"
            >
              <input
                required
                min="0"
                type="number"
                className={inputClass}
                placeholder="501"
                value={draft.price}
                onChange={(event) => update("price", event.target.value)}
              />
            </Field>
            <Field
              label="Temple Service Fee (₹)"
              hint="Includes purohit samarpana and temple upkeep fund"
            >
              <input
                type="text"
                className={inputClass}
                placeholder="250 mandir seva dakshina"
                value={draft.feeNote}
                onChange={(event) => update("feeNote", event.target.value)}
              />
            </Field>
            <div className="flex items-center justify-between gap-4 rounded-xl bg-temple-gray p-4 md:col-span-2">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-[#fff1d9] text-temple-gold-dark">
                  <Eye size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-temple-ink">
                    Active Status
                  </p>
                  <p className="mt-1 text-xs text-temple-brown">
                    {draft.active
                      ? "Active (Visible for devotee booking immediately on temple portal and app)"
                      : "Inactive (Hidden from devotee booking)"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={draft.active}
                aria-label="Available for booking"
                onClick={() => update("active", !draft.active)}
                className={`relative inline-flex h-5 w-10 shrink-0 items-center rounded-full transition-colors ${draft.active ? "bg-temple-gold" : "bg-[#c9c4bb]"}`}
              >
                <span
                  className={`size-4 rounded-full bg-white shadow-sm transition-transform ${draft.active ? "translate-x-5" : "translate-x-0.5"}`}
                />
              </button>
            </div>
            <Field label="Puja Description *" hint="Recommended 100–300 words" className="md:col-span-2">
              <textarea
                required
                rows={4}
                className={`${inputClass} resize-y`}
                placeholder="Enter a detailed description of the ritual, spiritual significance, and blessings for devotees..."
                value={draft.longDescription}
                onChange={(event) =>
                  update("longDescription", event.target.value)
                }
              />
            </Field>
          </div>
        </section>

        <section className="temple-card p-5 sm:p-6">
          <PujaSectionHeader
            icon={Info}
            step="STEP 2"
            title="Puja Schedule & Location"
            subtitle="Ritual timing, procedure classification, and mandir hall allocation."
          />
          <div className="grid gap-5 border-t border-temple-border-soft pt-6 md:grid-cols-3">
            <Field label="Ritual Type *">
              <select
                required
                className={inputClass}
                value={draft.ritualType}
                onChange={(event) => update("ritualType", event.target.value)}
              >
                {[
                  "Maha Abhishekham",
                  "Vedic Archana & Aarti",
                  "Havan & Yagna",
                  "Path & Katha",
                  "Special Puja",
                ].map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </Field>
            <Field label="Suggested Duration *">
              <select
                required
                className={inputClass}
                value={draft.duration}
                onChange={(event) => update("duration", event.target.value)}
              >
                {[
                  "30 Minutes",
                  "45 Minutes",
                  "1 Hour",
                  "90 Minutes",
                  "2 Hours",
                ].map((duration) => (
                  <option key={duration}>{duration}</option>
                ))}
              </select>
            </Field>
            <Field label="Puja Location in Mandir *">
              <input
                required
                className={inputClass}
                value={draft.detailLocation}
                onChange={(event) =>
                  update("detailLocation", event.target.value)
                }
              />
            </Field>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <Feature
              icon={Info}
              title="Devotee Capacity"
              description="Max 4 members per sankalp"
            />
            <Feature
              icon={Plus}
              title="Daily Frequency"
              description="3 slots per auspicious day"
            />
            <Feature
              icon={Eye}
              title="Live Darshan Option"
              description="Stream enabled by trust"
            />
          </div>
        </section>

        <section className="temple-card p-5 sm:p-6">
          <PujaSectionHeader
            icon={Package}
            step="STEP 3"
            title="Puja Samagri & Arrangements"
            subtitle="List sacred items, offerings, and ritual samagri arranged by temple seva samiti."
          />
          <div className="space-y-2 border-t border-temple-border-soft pt-6">
            {draft.samagri.map((item, index) => (
              <div
                key={`${index}-${item}`}
                className="flex items-center gap-3 rounded-xl bg-temple-gray p-3"
              >
                <Check
                  size={16}
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-temple-gold p-1 text-temple-ink"
                />
                <span className="flex-1 text-xs text-temple-ink">{item}</span>
                <button
                  type="button"
                  aria-label={`Remove ${item}`}
                  onClick={() =>
                    update(
                      "samagri",
                      draft.samagri.filter(
                        (_, itemIndex) => itemIndex !== index,
                      ),
                    )
                  }
                  className="rounded-lg p-2 text-temple-brown hover:bg-white"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              className={`${inputClass} flex-1`}
              placeholder="Type samagri item name (e.g., Tulsi Patra, Dhoop, Supari...)"
              value={newSamagri}
              onChange={(event) => setNewSamagri(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addSamagri();
                }
              }}
            />
            <button
              type="button"
              onClick={addSamagri}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
            >
              <Plus size={15} /> Add Item
            </button>
          </div>
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-temple-gray p-3 text-xs leading-5 text-temple-brown">
            <CircleExclamationPoint
              size={16}
              className="mt-0.5 shrink-0 text-temple-gold-dark"
            />
            Devotees can review this checklist when booking to know what is
            provided by the temple. Additional requested offerings can be added
            during devotee registration.
          </p>
        </section>

        <PujaPhotosSection
          photos={draft.photos}
          editable
          step="STEP 4"
          subtitle="Upload clear ritual altar and deity photos for devotee preview."
          onPhotosChange={updatePhotos}
          onUpload={addPhotos}
        />
      </form>
    </main>
  );
}
