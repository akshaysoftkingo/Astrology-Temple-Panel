import { useState } from "react";
import {
  ArrowLeft,
  Check,
  Info,
  Package,
  Trash2,
} from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";
import PujaSectionHeader from "../components/PujaSectionHeader.jsx";
import PujaPhotosSection from "../components/PujaPhotosSection.jsx";
import {
  defaultPujaPhotos,
  defaultPujaSamagri,
} from "../data/pujaDetailsDefaults.js";

const inputClass =
  "w-full rounded-xl border border-temple-border-soft bg-white px-3.5 py-3 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/50";
const labelClass = "mb-1.5 block text-xs font-medium text-temple-brown";

function Field({ label, className = "", children }) {
  return (
    <label className={className}>
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

function createDraft(puja) {
  return {
    ...puja,
    longDescription: puja.longDescription || puja.description || "",
    ritualType: puja.ritualType || "Vedic Puja & Aarti",
    duration: puja.duration || "45 Mins",
    detailLocation: puja.detailLocation || puja.location || "Main Garbhagriha",
    samagri: [...(puja.samagri || defaultPujaSamagri)],
    photos: (puja.photos || defaultPujaPhotos).map((photo) => ({
      ...photo,
      title: photo.title || photo.label || photo.name || "Ritual Photo",
      description: photo.description || photo.name || "",
    })),
  };
}

export default function EditPuja({ pujas, setPujas }) {
  const { pujaId } = useParams();
  const location = useLocation();
  const puja =
    pujas.find((item) => item.id === Number(pujaId)) || location.state?.puja;

  if (!puja) {
    return (
      <main className="px-5 pb-8 pt-5 text-xs text-temple-brown sm:px-7">
        Puja details could not be found.
      </main>
    );
  }

  return <PujaEditor key={puja.id} puja={puja} setPujas={setPujas} />;
}

function PujaEditor({ puja, setPujas }) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState(() => createDraft(puja));
  const [newItem, setNewItem] = useState("");

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function save(event) {
    event.preventDefault();
    const updated = {
      ...draft,
      price: Number(draft.price) || 0,
      description: draft.longDescription,
    };
    setPujas((current) =>
      current.map((item) => (item.id === updated.id ? updated : item)),
    );
    navigate(`/puja/${updated.id}`, { state: { puja: updated } });
  }

  function addPhotos(event) {
    const files = Array.from(event.target.files || []);
    const additions = files.map((file) => ({
      title: file.name.replace(/\.[^.]+$/, ""),
      description: "",
      src: URL.createObjectURL(file),
    }));
    setDraft((current) => ({
      ...current,
      photos: [...current.photos, ...additions],
    }));
    event.target.value = "";
  }

  return (
    <main className="px-5 pb-8 pt-5 sm:px-7">
      <button
        type="button"
        onClick={() => navigate(`/puja/${puja.id}`, { state: { puja } })}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-temple-brown hover:text-temple-ink"
      >
        <ArrowLeft size={18} /> Back to Puja Details
      </button>
      <form onSubmit={save} className="space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
                Edit Puja
              </h1>
              <span className="rounded-full bg-[#fff0d2] px-3 py-1 text-xs font-semibold text-temple-gold-dark">
                ID: PJ-{String(puja.id).padStart(4, "0")}
              </span>
            </div>
            <p className="mt-1 text-xs text-temple-brown sm:text-sm">
              Update the details, ritual guidelines, and sacred arrangements for
              this puja offering.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate(`/puja/${puja.id}`, { state: { puja } })}
              className="rounded-xl border border-temple-border-soft bg-white px-4 py-2 text-xs font-semibold text-temple-ink"
            >
              Cancel
            </button>
            <PrimaryActionButton type="submit" icon={Check}>
              Save Changes
            </PrimaryActionButton>
          </div>
        </header>

        <section className="temple-card p-5 sm:p-6">
          <PujaSectionHeader
            icon={Info}
            step="STEP 1"
            title="Puja Information"
            subtitle="Core setup details and configuration for devotee bookings and ritual schedule."
          />
          <div className="grid gap-5 border-t border-temple-border-soft pt-6 md:grid-cols-2">
            <Field label="Puja Name *">
              <input
                required
                className={inputClass}
                value={draft.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </Field>
            <Field label="Puja Category *">
              <input
                required
                className={inputClass}
                value={draft.category}
                onChange={(e) => update("category", e.target.value)}
              />
            </Field>
            <Field label="Puja Price (₹) *">
              <input
                required
                min="0"
                type="number"
                className={inputClass}
                value={draft.price}
                onChange={(e) => update("price", e.target.value)}
              />
            </Field>
            <Field label="Temple Service Fee Note">
              <input
                className={inputClass}
                value={
                  draft.feeNote ||
                  `₹${draft.price} per devotee / family sankalp`
                }
                onChange={(e) => update("feeNote", e.target.value)}
              />
            </Field>
            <div className="flex items-center justify-between gap-4 rounded-xl bg-temple-gray p-4 md:col-span-2">
              <div>
                <p className="font-semibold text-temple-ink">Active Status</p>
                <p className="mt-1 text-xs text-temple-brown">
                  Show this ritual for public bookings.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={draft.active}
                aria-label="Available for booking"
                onClick={() => update("active", !draft.active)}
                className={`inline-flex items-center gap-2 text-xs font-medium ${draft.active ? "text-temple-ink" : "text-temple-brown"}`}
              >
                <span
                  aria-hidden="true"
                  className={`relative inline-block h-5 w-10 shrink-0 rounded-full transition-colors ${draft.active ? "bg-temple-gold" : "bg-[#c9c4bb]"}`}
                >
                  <span
                    className={`absolute left-0.5 top-0.5 size-4 rounded-full bg-white shadow-sm transition-transform ${draft.active ? "translate-x-5" : "translate-x-0"}`}
                  />
                </span>
                <span>
                  {draft.active
                    ? "Active (Available for booking)"
                    : "Inactive (Unavailable for booking)"}
                </span>
              </button>
            </div>
            <Field label="Puja Description *" className="md:col-span-2">
              <textarea
                required
                rows={4}
                className={`${inputClass} resize-y`}
                value={draft.longDescription}
                onChange={(e) => update("longDescription", e.target.value)}
              />
            </Field>
          </div>
        </section>

        <section className="temple-card p-5 sm:p-6">
          <PujaSectionHeader
            icon={Info}
            step="STEP 2"
            title="Ritual & Schedule"
            subtitle="Timing, ritual procedure type, and temple area allocation."
          />
          <div className="grid gap-5 border-t border-temple-border-soft pt-6 md:grid-cols-3">
            <Field label="Ritual Type">
              <input
                className={inputClass}
                value={draft.ritualType}
                onChange={(e) => update("ritualType", e.target.value)}
              />
            </Field>
            <Field label="Suggested Duration">
              <input
                className={inputClass}
                value={draft.duration}
                onChange={(e) => update("duration", e.target.value)}
              />
            </Field>
            <Field label="Location in Mandir">
              <input
                className={inputClass}
                value={draft.detailLocation}
                onChange={(e) => update("detailLocation", e.target.value)}
              />
            </Field>
          </div>
        </section>

        <section className="temple-card p-5 sm:p-6">
          <PujaSectionHeader
            icon={Package}
            step="STEP 3"
            title="Puja Samagri & Arrangements"
            subtitle="Items and offerings prepared by temple sevas for this puja ritual."
          />
          <div className="grid gap-3 border-t border-temple-border-soft pt-6 md:grid-cols-2">
            {draft.samagri.map((item, index) => (
              <div
                key={`${index}-${item}`}
                className="flex items-center gap-3 rounded-xl bg-temple-gray p-3"
              >
                <input
                  aria-label={`Samagri item ${index + 1}`}
                  className="min-w-0 flex-1 bg-transparent text-xs text-temple-ink outline-none"
                  value={item}
                  onChange={(e) =>
                    update(
                      "samagri",
                      draft.samagri.map((value, i) =>
                        i === index ? e.target.value : value,
                      ),
                    )
                  }
                />
                <button
                  type="button"
                  aria-label={`Remove ${item}`}
                  onClick={() =>
                    update(
                      "samagri",
                      draft.samagri.filter((_, i) => i !== index),
                    )
                  }
                  className="rounded-lg p-2 text-temple-brown hover:bg-white"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              className={`${inputClass} flex-1`}
              placeholder="Type samagri item name to add (e.g. Tulsi Patra)"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (newItem.trim()) {
                    update("samagri", [...draft.samagri, newItem.trim()]);
                    setNewItem("");
                  }
                }
              }}
            />
            <button
              type="button"
              onClick={() => {
                if (newItem.trim()) {
                  update("samagri", [...draft.samagri, newItem.trim()]);
                  setNewItem("");
                }
              }}
              className="rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
            >
              + Add Samagri Item
            </button>
          </div>
        </section>

        <PujaPhotosSection
          photos={draft.photos}
          editable
          step="STEP 4 OF 4"
          subtitle="Temple ritual photos and sacred decor references."
          onPhotosChange={(photos) => update("photos", photos)}
          onUpload={addPhotos}
        />
      </form>
    </main>
  );
}
