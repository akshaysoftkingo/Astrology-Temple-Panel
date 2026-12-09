import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardList,
  Eye,
  MapPin,
  Play,
  Radio,
  Video,
} from "lucide-react";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";
import PujaSectionHeader from "../components/PujaSectionHeader.jsx";

const inputClass =
  "w-full rounded-xl border border-temple-border-soft bg-[#fbfcfe] px-3.5 py-2.5 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/50";

function Field({ label, required = false, children }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-temple-brown">
        {label}
        {required && <span className="ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${checked ? "bg-temple-gold" : "bg-slate-200"}`}
      >
        <span
          className={`size-5 rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-[22px]" : "translate-x-0.5"}`}
        />
      </button>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-temple-ink">{label}</p>
        <p className="mt-0.5 text-[10px] text-temple-brown">{description}</p>
      </div>
    </div>
  );
}

export default function CustomizeLiveStreamPage({
  stream,
  setStream,
  setDarshanLive,
}) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState(stream);
  const update = (key, value) =>
    setDraft((current) => ({ ...current, [key]: value }));

  function startStream(event) {
    event.preventDefault();
    setStream(draft);
    setDarshanLive(true);
    navigate("/live-darshan-puja");
  }

  function cancel() {
    navigate("/live-darshan-puja");
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <button
        type="button"
        onClick={cancel}
        className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown hover:text-temple-ink"
      >
        <ArrowLeft size={18} /> Back to Live Darshan
      </button>
      <form onSubmit={startStream} className="space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
              Customize Live Stream
            </h1>
            <p className="mt-1 text-xs text-temple-brown sm:text-sm">
              Set up and customize your live darshan before going live.
            </p>
          </div>
        </header>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,.88fr)]">
          <section className="temple-card p-4 sm:p-5">
            <PujaSectionHeader icon={ClipboardList} title="Stream Details" />
            <div className="mt-5 space-y-4">
              <Field label="Stream Title" required>
                <input
                  required
                  className={inputClass}
                  value={draft.name}
                  onChange={(event) => update("name", event.target.value)}
                />
              </Field>
              <Field label="Description">
                <textarea
                  rows={3}
                  maxLength={200}
                  className={`${inputClass} resize-y`}
                  value={draft.description}
                  onChange={(event) =>
                    update("description", event.target.value)
                  }
                />
                <span className="mt-1 block text-right text-[10px] text-slate-400">
                  {draft.description.length} / 200
                </span>
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Location" required>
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
                    ].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Darshan Type" required>
                  <select
                    required
                    className={inputClass}
                    value={draft.type}
                    onChange={(event) => update("type", event.target.value)}
                  >
                    {[
                      "Daily Darshan",
                      "Morning Darshan",
                      "Evening Aarti",
                      "Festival Darshan",
                    ].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </div>
          </section>

          <section className="temple-card p-4 sm:p-5">
            <PujaSectionHeader icon={Eye} title="Preview" />
            <div className="relative mt-5 flex min-h-64 flex-col justify-between overflow-hidden rounded-xl bg-[#453d32] p-4 text-white sm:min-h-[310px] sm:p-5">
              <img
                src="/images/live-darshan.svg"
                alt="Temple darshan stream preview"
                className="absolute inset-0 size-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/5 to-black/80" />
              <span className="relative inline-flex w-fit items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-[10px] font-bold text-white">
                <i className="size-1.5 rounded-full bg-white" /> LIVE PREVIEW
              </span>
              <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/25">
                <Play size={20} fill="currentColor" />
              </span>
              <div className="relative">
                <h3 className="text-sm font-semibold">
                  {draft.name || "Stream title"}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/85">
                  <MapPin size={14} />
                  {draft.location}
                </p>
              </div>
            </div>
          </section>
        </div>

        <section className="temple-card p-4 sm:p-5">
          <PujaSectionHeader
            icon={Video}
            title="Video Source"
            subtitle="Choose the camera or video source for live streaming."
          />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Camera Source" required>
              <select
                required
                className={inputClass}
                value={draft.camera}
                onChange={(event) => update("camera", event.target.value)}
              >
                {[
                  "Main Temple Camera (IP-Cam 01)",
                  "Camera 02: Temple Hall",
                  "Camera 03: Priest View",
                ].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Stream Quality">
              <select
                className={inputClass}
                value={draft.quality}
                onChange={(event) => update("quality", event.target.value)}
              >
                {["1080p HD", "720p HD", "480p SD"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
          </div>
        </section>

        <section className="temple-card p-4 sm:p-5">
          <PujaSectionHeader
            icon={Radio}
            title="Broadcast Settings"
            subtitle="Configure how your live darshan will be broadcast."
          />
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <Toggle
              label="Enable Live Chat"
              description="Allow devotees to send messages"
              checked={draft.chatEnabled}
              onChange={(value) => update("chatEnabled", value)}
            />
            <Toggle
              label="Allow Viewing on App"
              description="Show live stream on mobile app"
              checked={draft.appEnabled}
              onChange={(value) => update("appEnabled", value)}
            />
            <Toggle
              label="Record Stream"
              description="Save a copy of this live stream"
              checked={draft.recordStream}
              onChange={(value) => update("recordStream", value)}
            />
          </div>
        </section>

        <footer className="flex justify-end gap-2">
          <button
            type="button"
            onClick={cancel}
            className="rounded-xl border border-temple-border-soft bg-white px-4 py-2 text-xs font-semibold text-temple-ink"
          >
            Cancel
          </button>
          <PrimaryActionButton type="submit" icon={Play}>
            Start Live
          </PrimaryActionButton>
        </footer>
      </form>
    </main>
  );
}
