import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MoreVertical,
  Search,
} from "lucide-react";

const statuses = ["Confirmed", "Pending", "Completed", "Cancelled"];

const inputClass =
  "rounded-xl bg-temple-gray px-3.5 py-3 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/40";

function Summary({ title, value, icon: Icon, tone }) {
  return (
    <section className="temple-card flex min-h-[112px] items-center justify-between p-4 sm:p-5">
      <div>
        <h2 className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown sm:text-xs">
          {title}
        </h2>
        <p className="mt-2 text-2xl font-bold tracking-tight text-temple-ink sm:text-3xl">
          {value.toLocaleString("en-IN")}
        </p>
      </div>
      <span className={`grid size-12 place-items-center rounded-xl ${tone}`}>
        <Icon size={23} />
      </span>
    </section>
  );
}

export default function BookingManagement({ bookings = [] }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [puja, setPuja] = useState("All Pujas");
  const [status, setStatus] = useState("All Statuses");
  const [page, setPage] = useState(1);
  const [openActionId, setOpenActionId] = useState(null);
  const pageSize = 8;
  const pujas = useMemo(
    () => [...new Set(bookings.map((booking) => booking.puja))],
    [bookings],
  );
  const filtered = useMemo(
    () =>
      bookings.filter((booking) => {
        const query = search.trim().toLowerCase();
        return (
          (!query ||
            `${booking.id} ${booking.devotee}`.toLowerCase().includes(query)) &&
          (puja === "All Pujas" || booking.puja === puja) &&
          (status === "All Statuses" || booking.status === status)
        );
      }),
    [bookings, puja, search, status],
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const summary = {
    total: 1428 + bookings.filter((item) => item.isNew).length,
    upcoming:
      18 +
      bookings.filter(
        (item) =>
          item.isNew &&
          item.status !== "Completed" &&
          item.status !== "Cancelled",
      ).length,
    completed:
      1385 +
      bookings.filter((item) => item.isNew && item.status === "Completed")
        .length,
  };
  const changeFilter = (setter) => (event) => {
    setter(event.target.value);
    setPage(1);
  };

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <header>
        <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
          Bookings
        </h1>
        <p className="mt-1 text-xs text-temple-brown sm:text-sm">
          View and manage puja bookings at your temple.
        </p>
      </header>
      <div className="grid gap-3 md:grid-cols-3">
        <Summary
          title="Total bookings"
          value={summary.total}
          icon={CalendarDays}
          tone="bg-temple-cream text-temple-gold-dark"
        />
        <Summary
          title="Upcoming bookings"
          value={summary.upcoming}
          icon={Clock3}
          tone="bg-[#edf2ff] text-[#596477]"
        />
        <Summary
          title="Completed bookings"
          value={summary.completed}
          icon={CheckCircle2}
          tone="bg-temple-gray text-temple-brown"
        />
      </div>
      <section className="temple-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-temple-brown"
          />
          <input
            value={search}
            onChange={changeFilter(setSearch)}
            aria-label="Search booking ID or devotee name"
            placeholder="Search by Booking ID or Devotee Name..."
            className={`${inputClass} w-full py-3 pl-10`}
          />
        </label>
        <select
          aria-label="Filter by puja"
          value={puja}
          onChange={changeFilter(setPuja)}
          className={`${inputClass} sm:w-48`}
        >
          <option>All Pujas</option>
          {pujas.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          aria-label="Filter by booking status"
          value={status}
          onChange={changeFilter(setStatus)}
          className={`${inputClass} sm:w-40`}
        >
          <option>All Statuses</option>
          {statuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </section>
      <section className="temple-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1060px] border-collapse text-left">
            <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
              <tr>
                {[
                  "Booking ID",
                  "Devotee name",
                  "Puja name",
                  "Booking date",
                  "Puja date & time",
                  "Pandit name",
                  "Status",
                  "Action",
                ].map((label) => (
                  <th
                    scope="col"
                    key={label}
                    className={`px-4 py-3 ${label === "Action" ? "text-right" : ""}`}
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t border-temple-border-soft text-xs text-temple-brown hover:bg-[#fcfcfb]"
                >
                  <td className="whitespace-nowrap px-4 py-4 font-semibold text-temple-gold-dark">
                    #{booking.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 font-semibold text-temple-ink">
                    {booking.devotee}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-temple-ink">
                    {booking.puja}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4">
                    {booking.bookingDate}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4">
                    <span className="inline-flex items-center gap-2 text-temple-ink">
                      <CalendarCheck size={15} className="text-temple-brown" />
                      {booking.pujaDate}, {booking.time}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4">
                    {booking.pandit}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${booking.status === "Confirmed" ? "bg-[#edf2ff] text-[#755400]" : booking.status === "Pending" ? "bg-temple-cream text-[#664600]" : booking.status === "Completed" ? "bg-[#e8e8e6] text-temple-brown" : "bg-[#ffdcda] text-[#a60000]"}`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="relative px-4 py-4 text-right">
                    <button
                      type="button"
                      aria-label={`Actions for ${booking.id}`}
                      aria-expanded={openActionId === booking.id}
                      onClick={() =>
                        setOpenActionId((current) =>
                          current === booking.id ? null : booking.id,
                        )
                      }
                      className="rounded-lg p-1.5 text-temple-brown hover:bg-temple-gray"
                    >
                      <MoreVertical size={17} />
                    </button>
                    {openActionId === booking.id && (
                      <div className="absolute right-8 top-1/2 z-10 w-28 -translate-y-1/2 rounded-xl border border-temple-border-soft bg-white p-1.5 text-left shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            navigate(`/bookings/${booking.id}`, {
                              state: { booking },
                            });
                            setOpenActionId(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-temple-ink hover:bg-temple-gray"
                        >
                          View
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center text-xs text-temple-slate"
                  >
                    No bookings match your search and filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-temple-brown">
          <span>
            Showing{" "}
            <strong className="text-temple-ink">
              {rows.length ? (page - 1) * pageSize + 1 : 0} to{" "}
              {Math.min(page * pageSize, filtered.length)}
            </strong>{" "}
            of <strong className="text-temple-ink">{filtered.length}</strong>{" "}
            bookings
          </span>
          <nav aria-label="Booking pages" className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              aria-label="Previous page"
              className="grid size-8 place-items-center rounded-lg disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from(
              { length: Math.min(pageCount, 3) },
              (_, index) => index + 1,
            ).map((number) => (
              <button
                key={number}
                type="button"
                aria-current={page === number ? "page" : undefined}
                onClick={() => setPage(number)}
                className={`grid size-8 place-items-center rounded-lg ${page === number ? "bg-temple-gold font-bold text-temple-ink" : "hover:bg-temple-gray"}`}
              >
                {number}
              </button>
            ))}
            {pageCount > 3 && (
              <>
                <span className="px-1">…</span>
                <button
                  type="button"
                  onClick={() => setPage(pageCount)}
                  className="grid size-8 place-items-center rounded-lg hover:bg-temple-gray"
                >
                  {pageCount}
                </button>
              </>
            )}
            <button
              type="button"
              disabled={page >= pageCount}
              onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
              aria-label="Next page"
              className="grid size-8 place-items-center rounded-lg disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </nav>
        </footer>
      </section>
    </main>
  );
}
