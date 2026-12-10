import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Archive,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  CircleStop,
  Clock3,
  Eye,
  Filter,
  Flame,
  ListChecks,
  MapPin,
  Maximize,
  Mic,
  MonitorUp,
  Pencil,
  Plus,
  Radio,
  Settings2,
  Signal,
  Square,
  UserRound,
  Users,
  Video,
  Volume2,
  X,
} from "lucide-react";

import PrimaryActionButton from "../components/PrimaryActionButton.jsx";
import { initialLiveStream } from "../data/liveStream.js";

export const initialLiveSchedule = [
  {
    id: 1,
    puja: "Ganesh Puja",
    subtitle: "Special Siddhi Sankalp",
    priest: "Pt. Rahul Sharma",
    date: "12 Dec 2026",
    time: "09:00 AM IST",
    location: "Main Garbhagriha",
    status: "Scheduled",
  },
  {
    id: 2,
    puja: "Maha Rudrabhishek",
    subtitle: "Shukla Paksha Special",
    priest: "Pt. Amit Joshi",
    date: "13 Dec 2026",
    time: "10:00 AM IST",
    location: "Main Temple Hall",
    status: "Scheduled",
  },
  {
    id: 3,
    puja: "Satyanarayan Puja",
    subtitle: "Purnima Katha & Havan",
    priest: "Pt. Ramesh Shastri",
    date: "15 Dec 2026",
    time: "08:00 AM IST",
    location: "Puja Hall",
    status: "Scheduled",
  },
];

const initialArchives = [
  {
    id: 1,
    name: "Daily Temple Darshan",
    subtitle: "Mandir Standard Archive",
    type: "Live Darshan",
    source: "Main Garbhagriha IP-Cam",
    date: "08 Dec 2026",
    duration: "Full Day Feed",
    status: "Completed",
  },
  {
    id: 2,
    name: "Daily Morning Archana",
    subtitle: "Morning Routine Pooja",
    type: "Live Puja",
    source: "Pt. Rahul Sharma",
    date: "08 Dec 2026",
    duration: "45 Mins",
    status: "Completed",
  },
  {
    id: 3,
    name: "Shankhpanchamrit Snan",
    subtitle: "Special Deva Snana Ritual",
    type: "Live Puja",
    source: "Pt. Amit Joshi",
    date: "07 Dec 2026",
    duration: "1 hr 15 mins",
    status: "Completed",
  },
  {
    id: 4,
    name: "Evening Maha Aarti",
    subtitle: "Sandhya Aarti Recording",
    type: "Live Darshan",
    source: "Main Temple Camera",
    date: "06 Dec 2026",
    duration: "30 Mins",
    status: "Completed",
  },
  {
    id: 5,
    name: "Special Ganesh Archana",
    subtitle: "Sankalp Batch B",
    type: "Live Puja",
    source: "Pt. Ramesh Shastri",
    date: "05 Dec 2026",
    duration: "50 Mins",
    status: "Completed",
  },
];

const inputClass =
  "w-full rounded-xl border border-temple-border-soft bg-white px-3.5 py-2.5 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/50";

function StatCard({ title, value, caption, icon: Icon, live = false }) {
  return (
    <section className="temple-card flex min-h-[92px] items-center justify-between gap-3 p-4 sm:p-5">
      <div>
        <h2 className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
          {title}
        </h2>
        <div className="mt-1 flex items-baseline gap-2">
          <strong className="text-2xl font-bold leading-none text-temple-ink">
            {value}
          </strong>
          <span className="text-xs text-temple-brown">{caption}</span>
        </div>
      </div>
      <span
        className={`relative grid size-11 shrink-0 place-items-center rounded-xl ${live ? "bg-temple-cream text-temple-gold-dark" : "bg-temple-gray text-temple-brown"}`}
      >
        <Icon size={21} />
        {live && (
          <i className="absolute right-1 top-1 size-2.5 rounded-full border-2 border-white bg-emerald-500" />
        )}
      </span>
    </section>
  );
}

function TableSectionTitle({ title, subtitle, action }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-base font-semibold text-temple-ink">{title}</h2>
        <p className="mt-1 text-xs text-temple-brown">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function Detail({ label, value, sub, icon: Icon }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-semibold text-temple-brown">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold text-temple-ink">
        {value}
      </p>
      {sub && (
        <p className="mt-0.5 truncate text-xs text-temple-brown">{sub}</p>
      )}
      {Icon && <Icon className="sr-only" aria-hidden="true" />}
    </div>
  );
}

function RitualInfoCard({ label, value, icon: Icon }) {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-xl bg-temple-gray p-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-temple-gold-dark">
        <Icon size={16} strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-medium text-temple-brown">{label}</p>
        <p className="mt-0.5 truncate text-xs font-semibold text-temple-ink">
          {value}
        </p>
      </div>
    </div>
  );
}

function Modal({ title, onClose, children, onSubmit, submitLabel }) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/40 p-4"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <form
        onSubmit={onSubmit}
        role="dialog"
        aria-modal="true"
        className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-base font-bold text-temple-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-lg bg-temple-gray text-temple-brown"
          >
            <X size={17} />
          </button>
        </div>
        <div className="space-y-4">{children}</div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
          >
            Cancel
          </button>
          <PrimaryActionButton type="submit" icon={Check}>
            {submitLabel}
          </PrimaryActionButton>
        </div>
      </form>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-temple-brown">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function LiveDarshanPujaPage({ schedule, stream = initialLiveStream, setStream, darshanLive, setDarshanLive }) {
  const navigate = useNavigate();
  const [pujaLive, setPujaLive] = useState(true);
  const [archives] = useState(initialArchives);
  const [modal, setModal] = useState(null);
  const [filter, setFilter] = useState("All Types");
  const [page, setPage] = useState(1);
  const [selectedArchive, setSelectedArchive] = useState(null);
  const [showSankalp, setShowSankalp] = useState(false);
  const filteredArchives = useMemo(
    () =>
      filter === "All Types"
        ? archives
        : archives.filter((row) => row.type === filter),
    [archives, filter],
  );
  const visibleArchives = filteredArchives.slice((page - 1) * 3, page * 3);
  const activeCount = Number(darshanLive) + Number(pujaLive);

  function saveStream(event) {
    event.preventDefault();
    setModal(null);
  }

  function toggleArchiveFilter(value) {
    setFilter(value);
    setPage(1);
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
            Live Darshan &amp; Puja
          </h1>
          <p className="mt-1 text-xs text-temple-brown sm:text-sm">
            Manage temple darshan streams and live puja sessions from one
            unified control desk.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <PrimaryActionButton
            icon={Plus}
            onClick={() => navigate("/live-darshan-puja/schedule")}
          >
            Schedule Live Puja
          </PrimaryActionButton>
          <button
            type="button"
            onClick={() => navigate("/live-darshan-puja/start")}
            className="inline-flex items-center gap-2 rounded-xl bg-temple-gold-dark px-4 py-2 text-xs font-semibold text-white hover:brightness-95"
          >
            <Video size={15} />
            Start Darshan Live
          </button>
        </div>
      </header>

      <div className="grid gap-3 md:grid-cols-3">
        <StatCard
          title="Live Broadcasts Active"
          value={activeCount}
          caption="1 Darshan + 1 Ritual Live"
          icon={Radio}
          live={activeCount > 0}
        />
        <StatCard
          title="Upcoming Live Pujas"
          value={schedule.length}
          caption="Scheduled this week"
          icon={CalendarDays}
        />
        <StatCard
          title="Archived Sessions"
          value={27 + archives.length - initialArchives.length}
          caption="Recorded darshan & rituals"
          icon={Archive}
        />
      </div>

      <section className="temple-card p-3 sm:p-4">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark">
              <MapPin size={18} />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold text-temple-ink">
                  {stream.name}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${darshanLive ? "bg-temple-green-soft text-temple-green" : "bg-temple-gray text-temple-brown"}`}
                >
                  <i
                    className={`mr-1 inline-block size-1.5 rounded-full ${darshanLive ? "bg-temple-green" : "bg-temple-brown"}`}
                  />
                  {darshanLive ? "LIVE NOW" : "OFFLINE"}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs font-semibold text-temple-brown">
                {stream.camera}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setModal("edit-stream")}
              className="inline-flex items-center gap-2 rounded-xl bg-temple-gray px-3.5 py-2 text-xs font-semibold text-temple-ink"
            >
              <Pencil size={14} />
              Edit Details
            </button>
            <button
              type="button"
              onClick={() => setDarshanLive(false)}
              disabled={!darshanLive}
              className="inline-flex items-center gap-2 rounded-xl bg-[#fee2e2] px-3.5 py-2 text-xs font-semibold text-[#b42318] disabled:opacity-50"
            >
              <CircleStop size={13} />
              End Stream
            </button>
          </div>
        </header>

        <div className="grid gap-3 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.12fr)]">
          <div className="relative min-h-[136px] overflow-hidden rounded-xl bg-[#17120d] sm:min-h-[150px]">
            <img
              src="/images/live-darshan.svg"
              alt="Live view of the temple shrine"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/35" />
            <div className="absolute inset-x-3 top-3 flex flex-wrap items-center gap-2 text-[10px] font-semibold text-white sm:inset-x-4 sm:top-4">
              <span className="rounded-full bg-black/55 px-2.5 py-1">
                <MapPin className="mr-1 inline" size={12} />
                {stream.location}
              </span>
              {darshanLive && (
                <span className="rounded bg-red-600 px-2 py-1">● LIVE</span>
              )}
              <span className="rounded-full bg-black/55 px-2.5 py-1">
                1080p HD
              </span>
              <span className="rounded-full bg-black/55 px-2.5 py-1">
                <Eye className="mr-1 inline" size={12} />
                1,842 Devotees
              </span>
            </div>
            <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 text-white sm:inset-x-4 sm:bottom-4">
              <p className="text-sm font-semibold sm:text-base">
                {stream.name} – Altar Primary Stream
              </p>
              <div className="flex shrink-0 items-center gap-2 rounded-lg bg-black/55 p-2">
                <Volume2 size={15} />
                <Settings2 size={15} />
                <button
                  type="button"
                  aria-label="Preview broadcast"
                  className="text-white"
                >
                  <Maximize size={17} />
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <div className="flex min-h-[56px] min-w-0 items-center gap-1.5 rounded-xl bg-temple-gray p-1.5 sm:gap-2 sm:p-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white text-temple-gold-dark sm:size-8"><Video size={15} /></span>
              <Detail label="Stream Name" value={stream.name} sub="Standard mandir feed" />
            </div>
            <div className="flex min-h-[56px] min-w-0 items-center gap-1.5 rounded-xl bg-temple-gray p-1.5 sm:gap-2 sm:p-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white text-temple-gold-dark sm:size-8"><Video size={15} /></span>
              <Detail label="Video Source" value="Main Temple Camera" sub="IP-Cam 01 Garbhagriha" />
            </div>
            <div className="flex min-h-[56px] min-w-0 items-center gap-1.5 rounded-xl bg-temple-gray p-1.5 sm:gap-2 sm:p-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white text-temple-gold-dark sm:size-8"><MapPin size={15} /></span>
              <Detail label="Temple Location" value={stream.location} sub="Primary Inner Altar" />
            </div>
            <div className="flex min-h-[56px] min-w-0 items-center gap-1.5 rounded-xl bg-temple-gray p-1.5 sm:gap-2 sm:p-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white text-temple-gold-dark sm:size-8"><Signal size={15} /></span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-temple-brown">Stream Status</p>
                <p className={`mt-1 truncate text-xs font-semibold ${darshanLive ? "text-temple-green" : "text-temple-brown"}`}>
                  <i className={`mr-1.5 inline-block size-2 rounded-full ${darshanLive ? "bg-temple-green" : "bg-temple-brown"}`} />
                  {darshanLive ? "Active & Broadcasting" : "Stream Offline"}
                </p>
                <p className="mt-0.5 text-[10px] text-temple-brown">{darshanLive ? "Started 05:30 AM IST" : "Ready to start"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="temple-card p-4 sm:p-5">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark">
              <Flame size={18} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold text-temple-ink">
                  Active Ritual Session
                </h2>
                <span className="rounded-full bg-temple-cream px-2.5 py-1 text-[10px] font-semibold text-temple-gold-dark">
                  ● LIVE PUJA BROADCAST
                </span>
              </div>
              <p className="mt-0.5 text-xs font-semibold text-temple-brown">
                Special Morning Ritual • Sankalp Batch A
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-temple-gray px-3 py-2 text-xs text-temple-brown">
            <Clock3 size={14} />
            Elapsed: 35 Mins
          </span>
        </header>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(250px,.72fr)]">
          <div>
            <p className="text-xs font-semibold text-temple-gold-dark">
              ✦ Shodashopachara Vidhi
            </p>
            <h3 className="mt-2 text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
              Special Ganesh Archana &amp; Abhishek
            </h3>
            <p className="mt-2 max-w-3xl text-xs leading-5 text-temple-brown sm:text-sm">
              Conducted with sacred shodashopachara rituals, panchamrit snanam,
              and personalized gotra sankalpas for registered devotee families.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <RitualInfoCard
                icon={MapPin}
                label="Puja Location"
                value="Main Garbhagriha"
              />
              <RitualInfoCard
                icon={UserRound}
                label="Lead Pandit"
                value="Pt. Rameshwar Shastri"
              />
              <RitualInfoCard
                icon={Clock3}
                label="Start Time"
                value="Today, 10:30 AM IST"
              />
              <RitualInfoCard
                icon={Users}
                label="Devotee Sankalp"
                value="18 Devotees Connected"
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <PrimaryActionButton
                icon={MonitorUp}
                onClick={() => setPujaLive((current) => !current)}
              >
                {pujaLive ? "View Live Broadcast" : "Resume Live Session"}
              </PrimaryActionButton>
              <button
                type="button"
                onClick={() => setPujaLive(false)}
                disabled={!pujaLive}
                className="inline-flex items-center gap-2 rounded-xl border border-temple-border-soft bg-white px-4 py-2 text-xs font-semibold text-[#b42318] disabled:opacity-50"
              >
                <Square size={13} />
                End Live Session
              </button>
              <button
                type="button"
                onClick={() => setShowSankalp((current) => !current)}
                className="inline-flex items-center gap-2 rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-brown"
              >
                <ListChecks size={15} />
                Sankalp List
              </button>
            </div>
            {showSankalp && (
              <div className="mt-4 rounded-xl border border-temple-border-soft p-3 text-xs text-temple-brown">
                <strong className="text-temple-ink">Connected sankalps:</strong>{" "}
                Rajesh Sharma • Meera Joshi • Ananya Iyer • 15 more devotees
              </div>
            )}
          </div>
          <div className="relative min-h-52 overflow-hidden rounded-xl bg-[#21170f] lg:min-h-64">
            <img
              src="/images/puja-1.svg"
              alt="Ganesh ritual in progress"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
            <div className="absolute inset-x-3 top-3 flex justify-between gap-2 text-[10px] font-semibold text-white">
              <span className="rounded bg-red-600 px-2.5 py-1">● LIVE</span>
              <span className="rounded bg-black/55 px-2.5 py-1">
                Camera 03 (Priest View)
              </span>
            </div>
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-lg bg-black/65 px-3 py-2 text-[10px] text-white">
              <span className="inline-flex items-center gap-2">
                <Mic size={13} className="text-temple-gold" />
                Audio: Vedic Chanting Feed
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <Signal size={13} />
                42 watching
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="temple-card p-4 sm:p-5">
        <TableSectionTitle
          title="Upcoming Live Pujas"
          subtitle="Scheduled rituals and assigned temple priests for online devotee participation."
          action={
            <button
              type="button"
              onClick={() => setModal("roster")}
              className="inline-flex items-center gap-2 rounded-xl bg-temple-gray px-3 py-2 text-xs font-semibold text-temple-ink"
            >
              <CalendarDays size={14} />
              View Priest Roster
            </button>
          }
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[19%]" /> {/* Puja Name */}
              <col className="w-[19%]" /> {/* Pandit Name */}
              <col className="w-[16%]" /> {/* Date & Time */}
              <col className="w-[16%]" /> {/* Location */}
              <col className="w-[18%]" /> {/* Status */}
              <col className="w-[12%]" /> {/* Action */}
            </colgroup>
            <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
              <tr>
                {[
                  "Puja Name",
                  "Pandit Name",
                  "Date & Time",
                  "Location",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className={`px-3 py-3 ${heading === "Action" ? "text-right" : ""}`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedule.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-temple-border-soft text-xs text-temple-brown"
                >
                  <td className="px-3 py-3">
                    <strong className="block truncate text-temple-ink">
                      {row.puja}
                    </strong>
                    <span className="block truncate">{row.subtitle}</span>
                  </td>
                  <td className="truncate whitespace-nowrap px-3 py-3">{row.priest}</td>
                  <td className="whitespace-nowrap px-3 py-3">
                    <strong className="block truncate text-temple-ink">
                      {row.date}
                    </strong>
                    <span className="block truncate">{row.time}</span>
                  </td>
                  <td className="truncate whitespace-nowrap px-3 py-3">
                    {row.location}
                  </td>
                  <td className="px-3 py-3">
                    <span className="inline-block whitespace-nowrap rounded-full bg-temple-cream px-2.5 py-1 text-[10px] font-semibold text-temple-gold-dark">
                      {row.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedArchive({
                          ...row,
                          type: "Upcoming Live Puja",
                          status: "Scheduled",
                        })
                      }
                      className="whitespace-nowrap font-semibold text-temple-gold-dark"
                    >
                      View Details ›
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="temple-card p-4 sm:p-5">
        <TableSectionTitle
          title="Recent Live Sessions & Recordings"
          subtitle="Past completed live darshan broadcasts and recorded puja archives."
          action={
            <label className="inline-flex items-center gap-2 rounded-xl bg-temple-gray px-3 py-2 text-xs text-temple-ink">
              <Filter size={14} />
              <select
                aria-label="Filter recording type"
                className="bg-transparent outline-none"
                value={filter}
                onChange={(event) => toggleArchiveFilter(event.target.value)}
              >
                <option>All Types</option>
                <option>Live Darshan</option>
                <option>Live Puja</option>
              </select>
            </label>
          }
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[19%]" /> {/* Session Name */}
              <col className="w-[13%]" /> {/* Type */}
              <col className="w-[14%]" /> {/* Conducted By / Source */}
              <col className="w-[13%]" /> {/* Date */}
              <col className="w-[12%]" /> {/* Duration */}
              <col className="w-[13%]" /> {/* Status */}
              <col className="w-[13%]" /> {/* Action */}
            </colgroup>
            <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
              <tr>
                {[
                  "Session Name",
                  "Type",
                  "Conducted By / Source",
                  "Date",
                  "Duration",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className={`px-3 py-3 ${heading === "Action" ? "text-right" : ""}`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleArchives.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-temple-border-soft text-xs text-temple-brown"
                >
                  <td className="px-3 py-3">
                    <strong className="block truncate text-temple-ink">
                      {row.name}
                    </strong>
                    <span className="block truncate">{row.subtitle}</span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="inline-block whitespace-nowrap rounded bg-temple-cream px-2 py-1 text-[10px] font-semibold text-temple-gold-dark">
                      {row.type}
                    </span>
                  </td>
                  <td className="truncate whitespace-nowrap px-3 py-3">{row.source}</td>
                  <td className="truncate whitespace-nowrap px-3 py-3">{row.date}</td>
                  <td className="truncate whitespace-nowrap px-3 py-3">
                    {row.duration}
                  </td>
                  <td className="px-3 py-3">
                    <span className="inline-block whitespace-nowrap rounded-full bg-temple-gray px-2.5 py-1 text-[10px] font-semibold text-temple-brown">
                      {row.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedArchive(row)}
                      className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-temple-gold-dark"
                    >
                      <CirclePlay size={14} />
                      View Recording
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-temple-brown">
          <span>Showing {visibleArchives.length} of 27 recorded sessions</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous page"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="grid size-7 place-items-center rounded-lg bg-temple-gray"
            >
              <ChevronLeft size={15} />
            </button>
            {[1, 2, 3].map((number) => (
              <button
                key={number}
                type="button"
                aria-current={page === number ? "page" : undefined}
                onClick={() => setPage(number)}
                className={`grid size-7 place-items-center rounded-lg text-xs ${page === number ? "bg-temple-cream font-bold text-temple-gold-dark" : "hover:bg-temple-gray"}`}
              >
                {number}
              </button>
            ))}
            <button
              type="button"
              aria-label="Next page"
              onClick={() => setPage((current) => Math.min(3, current + 1))}
              className="grid size-7 place-items-center rounded-lg bg-temple-gray"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </footer>
      </section>

      {modal === "roster" && (
        <Modal
          title="Priest Roster"
          onClose={() => setModal(null)}
          onSubmit={(event) => {
            event.preventDefault();
            setModal(null);
          }}
          submitLabel="Done"
        >
          <ul className="space-y-2 text-xs text-temple-ink">
            {[
              "Pt. Rameshwar Shastri · Head Priest",
              "Pt. Rahul Sharma · Archana & Sankalp",
              "Pt. Amit Joshi · Abhishek & Havan",
            ].map((priest) => (
              <li key={priest} className="rounded-xl bg-temple-gray p-3">
                {priest}
              </li>
            ))}
          </ul>
        </Modal>
      )}

      {modal === "edit-stream" && (
        <Modal
          title="Edit Darshan Stream"
          onClose={() => setModal(null)}
          onSubmit={saveStream}
          submitLabel="Save Details"
        >
          <FormField label="Stream Name">
            <input
              required
              className={inputClass}
              value={stream.name}
              onChange={(event) =>
                setStream((current) => ({
                  ...current,
                  name: event.target.value,
                }))
              }
            />
          </FormField>
          <FormField label="Camera Source">
            <input
              required
              className={inputClass}
              value={stream.camera}
              onChange={(event) =>
                setStream((current) => ({
                  ...current,
                  camera: event.target.value,
                }))
              }
            />
          </FormField>
          <FormField label="Temple Location">
            <input
              required
              className={inputClass}
              value={stream.location}
              onChange={(event) =>
                setStream((current) => ({
                  ...current,
                  location: event.target.value,
                }))
              }
            />
          </FormField>
        </Modal>
      )}

      {selectedArchive && (
        <Modal
          title={
            selectedArchive.type === "Upcoming Live Puja"
              ? selectedArchive.puja
              : selectedArchive.name
          }
          onClose={() => setSelectedArchive(null)}
          onSubmit={(event) => {
            event.preventDefault();
            setSelectedArchive(null);
          }}
          submitLabel="Close"
        >
          <p className="text-xs text-temple-brown">
            {selectedArchive.subtitle || "Session details"}
          </p>
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-temple-gray p-4 text-xs">
            <Detail label="Status" value={selectedArchive.status} />
            <Detail label="Date" value={selectedArchive.date} />
            <Detail
              label="Location"
              value={selectedArchive.location || selectedArchive.source}
            />
            <Detail label="Session Type" value={selectedArchive.type} />
          </div>
        </Modal>
      )}
    </main>
  );
}
