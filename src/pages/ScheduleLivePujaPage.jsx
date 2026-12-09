import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarCheck,
  CalendarDays,
  Info,
  MapPin,
  Play,
  Radio,
  ShieldCheck,
  Video,
} from "lucide-react";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";
import PujaSectionHeader from "../components/PujaSectionHeader.jsx";

const inputClass =
  "w-full rounded-xl border border-temple-border-soft bg-white px-3.5 py-3 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/50";
const labelClass = "mb-1.5 block text-xs font-medium text-temple-ink";

function Field({ label, required = false, children }) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {required && <span className="ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}

function CapabilityToggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl bg-temple-gray p-4">
      <div>
        <p className="text-sm font-semibold text-temple-ink">{label}</p>
        <p className="mt-1 text-xs leading-5 text-temple-brown">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-10 shrink-0 items-center rounded-full transition-colors ${checked ? "bg-temple-gold" : "bg-[#c9c4bb]"}`}
      >
        <span
          className={`size-4 rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`}
        />
      </button>
    </div>
  );
}

export default function ScheduleLivePujaPage({ pujas = [], setSchedule }) {
  const navigate = useNavigate();
  const pujaOptions = [
    ...new Set([
      "Special Ganesh Archana & Abhishek",
      ...pujas.map((puja) => puja.name),
    ]),
  ];
  const [draft, setDraft] = useState({
    puja: "Special Ganesh Archana & Abhishek",
    priest: "Pt. Rameshwar Shastri (Head Priest)",
    date: "2026-12-12",
    time: "09:30",
    duration: "1 Hour",
    location: "Main Garbhagriha",
    streamTitle: "Special Ganesh Archana & Abhishek - Live Morning Broadcast",
    camera: "Camera 01: Main Garbhagriha (IP-Cam PTZ)",
    description:
      "Live Vedic chanting and sankalp abhishek rituals conducted by temple priests for registered devotees.",
    chatEnabled: true,
    archiveRecording: true,
  });

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function cancel() {
    navigate("/live-darshan-puja");
  }

  function schedulePuja(event) {
    event.preventDefault();
    const [hour, minute] = draft.time.split(":").map(Number);
    const timeDate = new Date();
    timeDate.setHours(hour, minute, 0, 0);
    const scheduled = {
      id: Date.now(),
      puja: draft.puja,
      subtitle: "Live puja session",
      priest: draft.priest.replace(/\s*\(.*\)$/, ""),
      date: new Date(`${draft.date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      time: `${timeDate.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })} IST`,
      location: draft.location,
      status: "Scheduled",
      duration: draft.duration,
      streamTitle: draft.streamTitle,
      camera: draft.camera,
      description: draft.description,
      chatEnabled: draft.chatEnabled,
      archiveRecording: draft.archiveRecording,
    };
    setSchedule((current) => [...current, scheduled]);
    navigate("/live-darshan-puja");
  }

  return (
    <main className="px-5 pb-8 pt-5 sm:px-7">
      <button
        type="button"
        onClick={cancel}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-temple-brown hover:text-temple-ink"
      >
        <ArrowLeft size={18} />
        Back to Live Darshan &amp; Puja
      </button>

      <form onSubmit={schedulePuja} className="space-y-5">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
              Schedule Live Puja
            </h1>
            <p className="mt-1 text-xs text-temple-brown sm:text-sm">
              Add puja details and schedule a live session.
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
            <PrimaryActionButton type="submit" icon={CalendarCheck}>
              Schedule Live Puja
            </PrimaryActionButton>
          </div>
        </header>

        <section className="temple-card p-5 sm:p-6">
          <PujaSectionHeader
            icon={CalendarDays}
            title="Puja Details"
            subtitle="Specify ritual information, priest assignment, and mandir hall schedule."
            action={
              <span className="inline-flex items-center gap-2 rounded-full bg-temple-gray px-3 py-2 text-xs font-semibold text-temple-brown">
                <i className="size-2 rounded-full bg-temple-gold-dark" />
                Ritual Configuration
              </span>
            }
          />
          <div className="grid gap-5 border-t border-temple-border-soft pt-6 md:grid-cols-2">
            <Field label="Select Puja" required>
              <select
                required
                className={inputClass}
                value={draft.puja}
                onChange={(event) => update("puja", event.target.value)}
              >
                {pujaOptions.map((puja) => (
                  <option key={puja}>{puja}</option>
                ))}
              </select>
            </Field>
            <Field label="Select Pandit" required>
              <select
                required
                className={inputClass}
                value={draft.priest}
                onChange={(event) => update("priest", event.target.value)}
              >
                {[
                  "Pt. Rameshwar Shastri (Head Priest)",
                  "Pt. Rahul Sharma",
                  "Pt. Amit Joshi",
                ].map((priest) => (
                  <option key={priest}>{priest}</option>
                ))}
              </select>
            </Field>
            <Field label="Puja Date" required>
              <span className="relative block">
                <input
                  required
                  type="date"
                  className={inputClass}
                  value={draft.date}
                  onChange={(event) => update("date", event.target.value)}
                />
              </span>
            </Field>
            <Field label="Start Time" required>
              <span className="relative block">
                <input
                  required
                  type="time"
                  className={inputClass}
                  value={draft.time}
                  onChange={(event) => update("time", event.target.value)}
                />
              </span>
            </Field>
            <Field label="Expected Duration" required>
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
            <Field label="Puja Location" required>
              <select
                required
                className={inputClass}
                value={draft.location}
                onChange={(event) => update("location", event.target.value)}
              >
                {[
                  "Main Garbhagriha",
                  "Main Temple Hall",
                  "Puja Hall",
                  "Yagna Mandap",
                ].map((location) => (
                  <option key={location}>{location}</option>
                ))}
              </select>
            </Field>
          </div>
          <p className="mt-5 flex items-center gap-2 rounded-xl bg-temple-gray p-3 text-xs leading-5 text-temple-brown">
            <Info size={16} className="shrink-0 text-temple-gold-dark" />
            Devotees registered for this ritual will receive an automated
            broadcast notification 15 minutes before commencement.
          </p>
        </section>

        <section className="temple-card p-5 sm:p-6">
          <PujaSectionHeader
            icon={Video}
            title="Live Streaming Details"
            subtitle="Configure broadcast feed, camera selection, and live stream info."
          />
          <div className="grid gap-5 border-t border-temple-border-soft pt-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)]">
            <div className="space-y-4">
              <Field label="Stream Title" required>
                <input
                  required
                  maxLength={100}
                  className={inputClass}
                  value={draft.streamTitle}
                  onChange={(event) =>
                    update("streamTitle", event.target.value)
                  }
                />
              </Field>
              <Field label="Select Camera" required>
                <select
                  required
                  className={inputClass}
                  value={draft.camera}
                  onChange={(event) => update("camera", event.target.value)}
                >
                  {[
                    "Camera 01: Main Garbhagriha (IP-Cam PTZ)",
                    "Camera 02: Temple Hall",
                    "Camera 03: Priest View",
                  ].map((camera) => (
                    <option key={camera}>{camera}</option>
                  ))}
                </select>
              </Field>
              <Field
                label={`Stream Description (Optional) · ${draft.description.length} / 300`}
              >
                <textarea
                  rows={4}
                  maxLength={300}
                  className={`${inputClass} resize-y`}
                  value={draft.description}
                  onChange={(event) =>
                    update("description", event.target.value)
                  }
                />
              </Field>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-temple-ink">
                  Camera Feed Preview
                </p>
                <span className="text-[10px] font-semibold text-temple-gold-dark">
                  ● LIVE SYNC
                </span>
              </div>
              <div className="relative overflow-hidden rounded-xl bg-[#20170f]">
                <img
                  src="/images/puja-1.svg"
                  alt="Preview of the selected shrine camera"
                  className="h-48 w-full object-cover sm:h-56"
                />
                <div className="absolute inset-0 bg-black/20" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded bg-red-600 px-2.5 py-1 text-[10px] font-semibold text-white">
                  <Video size={12} />
                  FEED PREVIEW
                </span>
                <span className="absolute right-3 top-3 rounded bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white">
                  1080p HD
                </span>
                <button
                  type="button"
                  aria-label="Preview camera feed"
                  className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-temple-gold-dark"
                >
                  <Play size={17} fill="currentColor" />
                </button>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                  <MapPin size={14} />
                  {draft.location}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="temple-card p-5 sm:p-6">
          <PujaSectionHeader
            icon={Radio}
            title="Interactive Stream Capabilities"
            subtitle="Manage interaction, recordings, and access permissions for this session."
          />
          <div className="grid gap-3 border-t border-temple-border-soft pt-6 md:grid-cols-2">
            <CapabilityToggle
              label="Enable Live Devotee Chat"
              description="Permit devotees to send prayers and chants during stream."
              checked={draft.chatEnabled}
              onChange={(value) => update("chatEnabled", value)}
            />
            <CapabilityToggle
              label="Archive Recording (VOD)"
              description="Store high-resolution playback for registered patrons."
              checked={draft.archiveRecording}
              onChange={(value) => update("archiveRecording", value)}
            />
          </div>
        </section>

        <footer className="temple-card flex items-center gap-2 p-4 text-xs text-temple-brown sm:p-5">
          <ShieldCheck size={17} className="shrink-0 text-temple-gold-dark" />
          The scheduled session will automatically appear in the{" "}
          <strong className="font-semibold text-temple-ink">
            Upcoming Live Pujas
          </strong>{" "}
          table.
        </footer>
      </form>
    </main>
  );
}
