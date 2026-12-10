import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarCheck,
  CalendarClock,
  CalendarHeart,
  Check,
  Megaphone,
  MoreVertical,
  Plus,
  Search,
  X,
} from "lucide-react";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";
import { formatEventDate, formatEventTime } from "../data/events.js";

const inputClass =
  "w-full rounded-xl border border-[#d9c7af] bg-white px-3.5 py-2.5 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/40";

function StatCard({ title, value, icon: Icon, tone }) {
  return (
    <section className="temple-card flex min-h-[96px] items-center justify-between gap-3 p-4 sm:min-h-[112px] sm:p-5">
      <div>
        <h2 className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
          {title}
        </h2>
        <p className="mt-1 text-2xl font-bold text-temple-ink">{value}</p>
      </div>
      <span className={`grid size-11 place-items-center rounded-xl ${tone}`}>
        <Icon size={21} />
      </span>
    </section>
  );
}

function EventDialog({ event, onClose, onSave }) {
  const [draft, setDraft] = useState(
    event || {
      name: "",
      date: "",
      time: "08:00",
      location: "Main Mandir Hall",
      status: "Upcoming",
      description: "",
    },
  );
  const viewOnly = Boolean(event?._viewOnly);
  const update = (key, value) =>
    setDraft((current) => ({ ...current, [key]: value }));
  function submit(e) {
    e.preventDefault();
    onSave(draft);
  }
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/40 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-temple-ink">
              {viewOnly ? "Event Details" : event ? "Edit Event" : "Add Event"}
            </h2>
            {event && (
              <p className="mt-1 text-xs text-temple-brown">{event.name}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-lg bg-temple-gray"
          >
            <X size={16} />
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-medium text-temple-brown sm:col-span-2">
            Event Name
            <input
              required
              disabled={viewOnly}
              className={`${inputClass} mt-1.5 disabled:bg-temple-gray`}
              value={draft.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </label>
          <label className="text-xs font-medium text-temple-brown">
            Event Date
            <input
              required
              type="date"
              disabled={viewOnly}
              className={`${inputClass} mt-1.5 disabled:bg-temple-gray`}
              value={draft.date}
              onChange={(e) => update("date", e.target.value)}
            />
          </label>
          <label className="text-xs font-medium text-temple-brown">
            Time
            <input
              required
              type="time"
              disabled={viewOnly}
              className={`${inputClass} mt-1.5 disabled:bg-temple-gray`}
              value={draft.time}
              onChange={(e) => update("time", e.target.value)}
            />
          </label>
          <label className="text-xs font-medium text-temple-brown">
            Location
            <input
              required
              disabled={viewOnly}
              className={`${inputClass} mt-1.5 disabled:bg-temple-gray`}
              value={draft.location}
              onChange={(e) => update("location", e.target.value)}
            />
          </label>
          {!viewOnly && (
            <label className="text-xs font-medium text-temple-brown">
              Status
              <select
                className={`${inputClass} mt-1.5`}
                value={draft.status}
                onChange={(e) => update("status", e.target.value)}
              >
                <option>Upcoming</option>
                <option>Completed</option>
              </select>
            </label>
          )}
          {viewOnly && (
            <p className="text-xs text-temple-brown">
              Status
              <strong className="mt-1 block text-sm text-temple-ink">
                {draft.status}
              </strong>
            </p>
          )}
          <label className="text-xs font-medium text-temple-brown sm:col-span-2">
            Description
            <textarea
              disabled={viewOnly}
              rows={3}
              className={`${inputClass} mt-1.5 resize-y disabled:bg-temple-gray`}
              value={draft.description}
              onChange={(e) => update("description", e.target.value)}
            />
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
          >
            {viewOnly ? "Close" : "Cancel"}
          </button>
          {!viewOnly && (
            <PrimaryActionButton type="submit" icon={Check}>
              {event ? "Save Changes" : "Add Event"}
            </PrimaryActionButton>
          )}
        </div>
      </form>
    </div>
  );
}

export default function EventManagement({ events = [], setEvents }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Statuses");
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState(undefined);
  const [openActionId, setOpenActionId] = useState(null);
  const pageSize = 7;
  const filtered = useMemo(
    () =>
      events.filter(
        (event) =>
          event.name.toLowerCase().includes(search.trim().toLowerCase()) &&
          (status === "All Statuses" || event.status === status),
      ),
    [events, search, status],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const upcoming = events.filter((event) => event.status === "Upcoming").length;
  const completed = events.filter(
    (event) => event.status === "Completed",
  ).length;

  function saveEvent(draft) {
    if (draft.id)
      setEvents((current) =>
        current.map((event) => (event.id === draft.id ? draft : event)),
      );
    else setEvents((current) => [{ ...draft, id: Date.now() }, ...current]);
    setDialog(undefined);
    setPage(1);
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
            Events Management
          </h1>
          <p className="mt-1 text-xs text-temple-brown sm:text-sm">
            Manage upcoming temple events and religious celebrations.
          </p>
        </div>
        <PrimaryActionButton
          icon={Plus}
          onClick={() => navigate("/events/new")}
        >
          Add Event
        </PrimaryActionButton>
      </header>

      <div className="grid gap-3 md:grid-cols-3">
        <StatCard
          title="Total Events"
          value={events.length}
          icon={Megaphone}
          tone="bg-temple-cream text-temple-gold-dark"
        />
        <StatCard
          title="Upcoming Events"
          value={upcoming}
          icon={CalendarClock}
          tone="bg-[#dce6fa] text-temple-slate"
        />
        <StatCard
          title="Completed Events"
          value={completed}
          icon={CalendarCheck}
          tone="bg-[#e9e9e7] text-temple-ink"
        />
      </div>

      <section className="temple-card flex flex-col items-stretch justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-5">
        <label className="relative w-full sm:max-w-[420px]">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-temple-brown"
          />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search events by name..."
            aria-label="Search events by name"
            className={`${inputClass} bg-[#faf9f7] py-3 pl-10`}
          />
        </label>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          aria-label="Filter events by status"
          className="rounded-xl border border-[#d9c7af] bg-[#faf9f7] px-3.5 py-3 text-xs text-temple-ink outline-none sm:w-44"
        >
          <option>All Statuses</option>
          <option>Upcoming</option>
          <option>Completed</option>
        </select>
      </section>

      <section className="temple-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[25%]" /> {/* Event Name */}
              <col className="w-[15%]" /> {/* Event Date */}
              <col className="w-[14%]" /> {/* Time */}
              <col className="w-[19%]" /> {/* Location */}
              <col className="w-[14%]" /> {/* Status */}
              <col className="w-[13%]" /> {/* Actions */}
            </colgroup>
            <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
              <tr>
                {[
                  "Event Name",
                  "Event Date",
                  "Time",
                  "Location",
                  "Status",
                  "Actions",
                ].map((name) => (
                  <th
                    key={name}
                    className={`px-4 py-3.5 ${name === "Actions" ? "text-right" : ""}`}
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((event) => (
                <tr
                  key={event.id}
                  className="border-t border-temple-border-soft text-xs text-temple-brown"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark">
                        <CalendarHeart size={17} strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0 truncate font-semibold text-temple-ink">
                        {event.name}
                      </span>
                    </div>
                  </td>
                  <td className="truncate whitespace-nowrap px-4 py-4">
                    {formatEventDate(event.date)}
                  </td>
                  <td className="truncate whitespace-nowrap px-4 py-4">
                    {formatEventTime(event.time)}
                  </td>
                  <td className="break-words px-4 py-4">{event.location}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${event.status === "Upcoming"
                        ? "bg-temple-cream text-temple-ink"
                        : "bg-[#e9e9e7] text-temple-brown"
                        }`}
                    >
                      {event.status}
                    </span>
                  </td>
                  <td className="relative px-4 py-4 text-right">
                    <button
                      type="button"
                      aria-label={`Actions for ${event.name}`}
                      aria-expanded={openActionId === event.id}
                      onClick={() =>
                        setOpenActionId((current) =>
                          current === event.id ? null : event.id,
                        )
                      }
                      className="rounded-lg p-1.5 text-temple-brown hover:bg-temple-gray"
                    >
                      <MoreVertical size={17} />
                    </button>
                    {openActionId === event.id && (
                      <div className="absolute right-8 top-1/2 z-10 w-24 -translate-y-1/2 rounded-xl border border-temple-border-soft bg-white p-1.5 text-left shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            setDialog({ ...event, _viewOnly: true });
                            setOpenActionId(null);
                          }}
                          className="block w-full rounded-lg px-3 py-2 text-left text-xs text-temple-ink hover:bg-temple-gray"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDialog(event);
                            setOpenActionId(null);
                          }}
                          className="block w-full rounded-lg px-3 py-2 text-left text-xs text-temple-ink hover:bg-temple-gray"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-4 py-12 text-center text-xs text-temple-brown"
                  >
                    No events match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-temple-border-soft px-4 py-3 text-xs text-temple-brown">
          <span>
            Showing {rows.length ? (page - 1) * pageSize + 1 : 0}-
            {Math.min(page * pageSize, filtered.length)} of {filtered.length}{" "}
            events
          </span>
          <nav aria-label="Event pages" className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="rounded-lg border border-[#e8dfd2] px-3 py-1.5 disabled:opacity-50"
            >
              Previous
            </button>
            {Array.from({ length: pages }, (_, index) => index + 1).map(
              (number) => (
                <button
                  key={number}
                  type="button"
                  aria-current={page === number ? "page" : undefined}
                  onClick={() => setPage(number)}
                  className={`grid size-8 place-items-center rounded-lg border ${page === number ? "border-temple-gold bg-temple-gold font-bold text-temple-gold-dark" : "border-[#e8dfd2] hover:bg-temple-gray"}`}
                >
                  {number}
                </button>
              ),
            )}
            <button
              type="button"
              disabled={page === pages}
              onClick={() => setPage((current) => Math.min(pages, current + 1))}
              className="rounded-lg border border-[#e8dfd2] px-3 py-1.5 disabled:opacity-50"
            >
              Next
            </button>
          </nav>
        </footer>
      </section>

      {dialog !== undefined && (
        <EventDialog
          event={dialog || undefined}
          onClose={() => setDialog(undefined)}
          onSave={saveEvent}
        />
      )}
    </main>
  );
}
