import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarHeart,
  CalendarClock,
  MapPin,
  Clock,
  Megaphone,
} from "lucide-react";
import { formatEventDate, formatEventTime } from "../data/events.js";

function InfoTile({ icon: Icon, label, children, className = "" }) {
  return (
    <div
      className={`flex min-w-0 items-center gap-3 rounded-xl bg-temple-gray p-3 ${className}`}
    >
      {Icon && (
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#eeece7] text-temple-brown">
          <Icon size={19} />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-xs font-semibold text-temple-brown">{label}</p>
        {children}
      </div>
    </div>
  );
}

function Value({ children, className = "" }) {
  return (
    <p
      className={`mt-1 break-words text-sm font-semibold text-temple-ink ${className}`}
    >
      {children}
    </p>
  );
}

function SectionTitle({ icon: Icon, children, trailing }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-temple-gray text-temple-gold-dark">
          <Icon size={21} />
        </span>
        <h2 className="text-base font-semibold tracking-tight text-temple-ink sm:text-lg">
          {children}
        </h2>
      </div>
      {trailing}
    </div>
  );
}

export default function ViewEventPage({ events = [] }) {
  const { eventId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const event = events.find((item) => item.id === Number(eventId)) || state?.event;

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

  const statusTone =
    event.status === "Upcoming"
      ? "bg-temple-cream text-temple-ink"
      : "bg-[#e9e9e7] text-temple-brown";

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <button
        onClick={() => navigate("/events")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown hover:text-temple-gold-dark"
      >
        <ArrowLeft size={19} /> Back to Events
      </button>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
              {event.name}
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${statusTone}`}
            >
              {event.status === "Upcoming" && <CalendarClock size={15} />}
              {event.status}
            </span>
          </div>
          <p className="mt-1 max-w-3xl text-xs text-temple-brown sm:text-sm">
            Review event details and schedule information.
          </p>
        </div>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[1.45fr_1fr]">
        <div className="space-y-5">
          <section className="temple-card p-4 sm:p-6">
            <SectionTitle icon={CalendarHeart}>Event Information</SectionTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoTile label="Event Name">
                <Value className="text-lg sm:text-xl">{event.name}</Value>
              </InfoTile>
              <InfoTile icon={CalendarClock} label="Event Date">
                <Value>{formatEventDate(event.date)}</Value>
              </InfoTile>
              <InfoTile icon={Clock} label="Time">
                <Value>{formatEventTime(event.time)}</Value>
              </InfoTile>
              <InfoTile icon={MapPin} label="Location">
                <Value>{event.location}</Value>
              </InfoTile>
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <section className="temple-card p-4 sm:p-6">
            <SectionTitle
              icon={Megaphone}
              trailing={
                <span className="rounded-lg bg-temple-cream px-3 py-1.5 text-xs font-semibold text-temple-gold-dark">
                  {event.status}
                </span>
              }
            >
              Event Summary
            </SectionTitle>
            <div className="rounded-xl bg-temple-gray p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-temple-gold-dark">
                Event Status
              </p>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-temple-ink sm:text-xl">
                {event.status}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-temple-brown sm:text-sm">
                {event.description ||
                  "This is a special temple event where devotees can participate in religious ceremonies and receive blessings."}
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
