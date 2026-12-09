import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Camera,
  Check,
  MapPin,
  UploadCloud,
} from "lucide-react";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";

const inputClass =
  "w-full rounded-xl border border-[#d9c7af] bg-white px-3.5 py-2.5 text-xs text-temple-ink outline-none placeholder:text-temple-brown/70 focus:ring-2 focus:ring-temple-gold/40";

function Field({ label, required = false, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold text-temple-ink">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </span>
      {children}
    </label>
  );
}

export default function AddEventPage({ setEvents }) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    description: "",
    status: "Upcoming",
    registrationEnabled: false,
    image: "",
  });
  const [imageName, setImageName] = useState("");
  const [error, setError] = useState("");
  const update = (key, value) =>
    setDraft((current) => ({ ...current, [key]: value }));

  function selectImage(file) {
    if (!file) return;
    if (!/^image\/(svg\+xml|png|jpeg|gif)$/.test(file.type)) {
      setError("Choose an SVG, PNG, JPG, or GIF image.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("The event image must be 8MB or smaller.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      update("image", String(reader.result));
      setImageName(file.name);
      setError("");
    };
    reader.readAsDataURL(file);
  }

  function save(event) {
    event.preventDefault();
    setEvents((current) => [
      {
        ...draft,
        id: Date.now(),
        name: draft.name.trim(),
        location: draft.location.trim(),
        description: draft.description.trim(),
      },
      ...current,
    ]);
    navigate("/events");
  }

  function cancel() {
    navigate("/events");
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <button
        type="button"
        onClick={cancel}
        className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown hover:text-temple-gold-dark"
      >
        <ArrowLeft size={18} /> Back to Events
      </button>
      <header>
        <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
          Add New Event
        </h1>
        <p className="mt-1 text-xs text-temple-brown sm:text-sm">
          Schedule a new upcoming temple event or religious celebration.
        </p>
      </header>

      <form onSubmit={save} className="temple-card p-5 sm:p-6">
        <section>
          <h2 className="flex items-center gap-2 border-b border-temple-border-soft pb-3 text-base font-semibold text-temple-ink sm:text-lg">
            <CalendarDays size={19} className="text-temple-gold-dark" /> Event
            Details
          </h2>
          <div className="grid gap-x-5 gap-y-4 pt-5 md:grid-cols-2">
            <Field label="Event Name" required className="md:col-span-2">
              <input
                required
                autoFocus
                maxLength={100}
                value={draft.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="e.g., Annual Rath Yatra Celebration"
                className={inputClass}
              />
            </Field>
            <Field label="Event Date" required>
              <input
                required
                type="date"
                value={draft.date}
                onChange={(event) => update("date", event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Event Time" required>
              <input
                required
                type="time"
                value={draft.time}
                onChange={(event) => update("time", event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Location / Venue" required className="md:col-span-2">
              <span className="relative block">
                <MapPin
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-temple-brown"
                />
                <select
                  required
                  value={draft.location}
                  onChange={(event) => update("location", event.target.value)}
                  className={`${inputClass} pl-10`}
                >
                  <option value="" disabled>
                    Select temple venue
                  </option>
                  {[
                    "Main Mandir Hall",
                    "Main Garbhagriha",
                    "Temple Ghat & Courtyard",
                    "Shiva Shrine",
                    "Sabha Mandap",
                    "Temple Courtyard",
                    "Hanuman Shrine",
                    "Other Venue",
                  ].map((venue) => (
                    <option key={venue}>{venue}</option>
                  ))}
                </select>
              </span>
            </Field>
            <Field label="Description & Significance" className="md:col-span-2">
              <textarea
                rows={4}
                maxLength={1000}
                value={draft.description}
                onChange={(event) => update("description", event.target.value)}
                placeholder="Describe event details, cultural significance, and special rituals..."
                className={`${inputClass} resize-y`}
              />
            </Field>
          </div>
        </section>

        <section className="mt-7">
          <h2 className="flex items-center gap-2 border-b border-temple-border-soft pb-3 text-base font-semibold text-temple-ink sm:text-lg">
            <Camera size={19} className="text-temple-gold-dark" /> Media &amp;
            Status
          </h2>
          <div className="space-y-4 pt-5">
            <Field label="Event Banner / Photo (Optional)">
              <label
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  selectImage(event.dataTransfer.files?.[0]);
                }}
                className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#d9c7af] bg-temple-gray px-4 py-6 text-center transition hover:bg-[#f0efec]"
              >
                {draft.image ? (
                  <span className="flex flex-col items-center gap-2">
                    <img
                      src={draft.image}
                      alt="Event banner preview"
                      className="h-24 max-w-full rounded-lg object-cover"
                    />
                    <span className="text-xs font-medium text-temple-ink">
                      {imageName}
                    </span>
                    <span className="text-[10px] text-temple-gold-dark">
                      Click to replace
                    </span>
                  </span>
                ) : (
                  <>
                    <span className="mb-2 grid size-12 place-items-center rounded-full bg-temple-cream text-temple-gold-dark">
                      <UploadCloud size={23} />
                    </span>
                    <span className="text-xs font-semibold text-temple-ink">
                      Click to upload or drag and drop
                    </span>
                    <span className="mt-1 text-[10px] text-temple-brown">
                      SVG, PNG, JPG or GIF (max. 8MB)
                    </span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/svg+xml,image/png,image/jpeg,image/gif"
                  className="sr-only"
                  onChange={(event) => selectImage(event.target.files?.[0])}
                />
              </label>
            </Field>
            {error && (
              <p role="alert" className="text-xs font-medium text-red-600">
                {error}
              </p>
            )}
            <div className="grid items-center gap-4 md:grid-cols-2">
              <Field label="Initial Status">
                <select
                  value={draft.status}
                  onChange={(event) => update("status", event.target.value)}
                  className={inputClass}
                >
                  <option>Upcoming</option>
                  <option>Completed</option>
                </select>
              </Field>
              <label className="flex items-center gap-2 pt-5 text-xs text-temple-ink">
                <input
                  type="checkbox"
                  checked={draft.registrationEnabled}
                  onChange={(event) =>
                    update("registrationEnabled", event.target.checked)
                  }
                  className="size-4 accent-temple-gold"
                />
                Enable devotee attendance registration for this event
              </label>
            </div>
          </div>
        </section>

        <footer className="mt-6 flex justify-end gap-2 border-t border-temple-border-soft pt-5">
          <button
            type="button"
            onClick={cancel}
            className="rounded-xl border border-[#d9c7af] bg-white px-4 py-2 text-xs font-semibold text-temple-ink"
          >
            Cancel
          </button>
          <PrimaryActionButton type="submit" icon={Check}>
            Save Event
          </PrimaryActionButton>
        </footer>
      </form>
    </main>
  );
}
