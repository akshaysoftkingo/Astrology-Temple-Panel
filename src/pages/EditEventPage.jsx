import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";

const inputClass =
  "w-full rounded-xl border border-temple-border-soft bg-white px-3.5 py-2.5 text-xs text-temple-ink outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-temple-gold/40";

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-temple-ink">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function EditEventPage({ events = [], setEvents }) {
  const { eventId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const event = events.find((item) => item.id === Number(eventId)) || state?.event;

  const [draft, setDraft] = useState(
    event
      ? {
        name: event.name,
        date: event.date,
        time: event.time,
        location: event.location,
        status: event.status,
        description: event.description,
      }
      : {
        name: "",
        date: "",
        time: "08:00",
        location: "Main Mandir Hall",
        status: "Upcoming",
        description: "",
      }
  );

  if (!event) {
    return (
      <main className="px-5 py-8 sm:px-7">
        <button
          onClick={() => navigate("/events")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown"
        >
          <ArrowLeft size={18} /> Back to Events
        </button>
        <section className="temple-card mt-5 p-8 text-center">
          <h1 className="text-lg font-bold text-temple-ink">
            Event not found
          </h1>
          <p className="mt-2 text-xs text-temple-slate">
            This event may have been removed.
          </p>
        </section>
      </main>
    );
  }

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function save(eventForm) {
    eventForm.preventDefault();
    setEvents((current) =>
      current.map((item) =>
        item.id === event.id
          ? {
            ...item,
            name: draft.name,
            date: draft.date,
            time: draft.time,
            location: draft.location,
            status: draft.status,
            description: draft.description,
          }
          : item
      )
    );
    navigate("/events");
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <button
        type="button"
        onClick={() => navigate("/events")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-temple-gold-dark hover:text-temple-ink"
      >
        <ArrowLeft size={18} /> Back to Events
      </button>
      <header>
        <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
          Edit Event
        </h1>
        <p className="mt-1 text-xs text-temple-brown sm:text-sm">
          Update event details and schedule information.
        </p>
      </header>

      <form onSubmit={save} className="space-y-5">
        <section className="temple-card space-y-5 p-5 sm:p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Event Name" className="sm:col-span-2">
              <input
                required
                autoFocus
                value={draft.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="e.g., Diwali Celebration"
                className={inputClass}
              />
            </Field>
            <Field label="Event Date">
              <input
                required
                type="date"
                value={draft.date}
                onChange={(event) => update("date", event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Time">
              <input
                required
                type="time"
                value={draft.time}
                onChange={(event) => update("time", event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Location">
              <input
                required
                value={draft.location}
                onChange={(event) => update("location", event.target.value)}
                placeholder="Main Mandir Hall"
                className={inputClass}
              />
            </Field>
            <Field label="Status">
              <select
                value={draft.status}
                onChange={(event) => update("status", event.target.value)}
                className={inputClass}
              >
                <option>Upcoming</option>
                <option>Completed</option>
              </select>
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <textarea
                rows={4}
                maxLength={300}
                value={draft.description}
                onChange={(event) => update("description", event.target.value)}
                placeholder="Enter event description..."
                className={`${inputClass} resize-y`}
              />
            </Field>
          </div>
        </section>

        <footer className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => navigate("/events")}
            className="rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
          >
            Cancel
          </button>
          <PrimaryActionButton type="submit" icon={Check}>
            Save Changes
          </PrimaryActionButton>
        </footer>
      </form>
    </main>
  );
}
