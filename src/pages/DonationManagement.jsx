import { useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  IndianRupee,
  HandHeart,
  Plus,
  CreditCard,
  RotateCcw,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
} from "lucide-react";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";

const inputClass =
  "w-full rounded-xl border border-temple-border-soft bg-temple-gray px-3.5 py-2.5 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/40";

const donationTypes = [
  "Annadanam",
  "Temple Maintenance",
  "General Donation",
  "Festival Donation",
];

function Summary({ title, value, caption, icon: Icon, currency = false }) {
  return (
    <section className="temple-card flex min-h-[116px] items-start justify-between gap-3 p-4 sm:min-h-[132px] sm:p-5">
      <div className="min-w-0">
        <h2 className="text-[10px] font-semibold uppercase tracking-wide text-temple-slate sm:text-xs">
          {title}
        </h2>
        <p className="mt-2 text-2xl font-bold tracking-tight text-temple-ink sm:text-3xl">
          {currency && "₹"}
          {value}
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-temple-slate">
          <HandHeart size={13} className="text-temple-gold-dark" />
          {caption}
        </p>
      </div>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark sm:size-12">
        <Icon size={22} />
      </span>
    </section>
  );
}

function DonationDialog({ donation, onClose, onSave }) {
  const [draft, setDraft] = useState(
    donation || {
      donor: "",
      type: donationTypes[0],
      amount: "",
      status: "Completed",
    },
  );
  const [viewOnly] = useState(Boolean(donation));
  function submit(event) {
    event.preventDefault();
    onSave({ ...draft, amount: Number(draft.amount) });
  }
  const update = (key, value) =>
    setDraft((current) => ({ ...current, [key]: value }));
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/40 p-4"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-temple-ink">
              Donation Details
            </h2>
            {donation && (
              <p className="mt-1 text-xs text-temple-brown">#{donation.id}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-lg bg-temple-gray text-temple-brown"
          >
            <X size={17} />
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-medium text-temple-brown">
            Donor Name
            <input
              required
              disabled={viewOnly}
              className={`${inputClass} mt-1.5 bg-white disabled:bg-temple-gray`}
              value={draft.donor}
              onChange={(event) => update("donor", event.target.value)}
            />
          </label>
          <label className="text-xs font-medium text-temple-brown">
            Donation Type
            <select
              disabled={viewOnly}
              className={`${inputClass} mt-1.5 bg-white disabled:bg-temple-gray`}
              value={draft.type}
              onChange={(event) => update("type", event.target.value)}
            >
              {donationTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className="text-xs font-medium text-temple-brown">
            Amount (₹)
            <input
              required
              min="1"
              type="number"
              disabled={viewOnly}
              className={`${inputClass} mt-1.5 bg-white disabled:bg-temple-gray`}
              value={draft.amount}
              onChange={(event) => update("amount", event.target.value)}
            />
          </label>
          {!viewOnly && (
            <label className="text-xs font-medium text-temple-brown">
              Payment Status
              <select
                className={`${inputClass} mt-1.5 bg-white`}
                value={draft.status}
                onChange={(event) => update("status", event.target.value)}
              >
                <option>Completed</option>
                <option>Pending</option>
              </select>
            </label>
          )}
          {viewOnly && (
            <div className="text-xs font-medium text-temple-brown">
              Payment Status
              <p className="mt-1.5 text-sm font-semibold text-temple-ink">
                {draft.status}
              </p>
            </div>
          )}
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
              Add Donation
            </PrimaryActionButton>
          )}
        </div>
      </form>
    </div>
  );
}

function formatAmount(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export default function DonationManagement({ donations = [], setDonations }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All Types");
  const [status, setStatus] = useState("All Statuses");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(undefined);
  const [openActionId, setOpenActionId] = useState(null);
  const pageSize = 7;
  const filtered = useMemo(
    () =>
      donations.filter((donation) => {
        const query = search.trim().toLowerCase();
        return (
          (!query ||
            `${donation.donor} ${donation.id}`.toLowerCase().includes(query)) &&
          (type === "All Types" || donation.type === type) &&
          (status === "All Statuses" || donation.status === status)
        );
      }),
    [donations, search, type, status],
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const donationTotal =
    482500 +
    donations
      .filter((item) => item.isNew)
      .reduce((sum, item) => sum + item.amount, 0);
  const todayTotal =
    34200 +
    donations
      .filter((item) => item.isNew)
      .reduce((sum, item) => sum + item.amount, 0);

  function reset() {
    setSearch("");
    setType("All Types");
    setStatus("All Statuses");
    setPage(1);
  }
  function addDonation(item) {
    const now = new Date();
    const date = `${now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}, ${now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;
    const donation = {
      ...item,
      id: `DON-${Date.now().toString().slice(-4)}`,
      date,
      isNew: true,
    };
    setDonations((current) => [donation, ...current]);
    setSelected(undefined);
    setPage(1);
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
            Donation Management
          </h1>
          <p className="mt-1 text-xs text-temple-slate sm:text-sm">
            Manage donations received by your temple.
          </p>
        </div>
        <PrimaryActionButton icon={Plus} onClick={() => setSelected(null)}>
          Add Donation
        </PrimaryActionButton>
      </header>

      <div className="grid gap-3 md:grid-cols-3">
        <Summary
          title="Total Donations"
          value={donationTotal.toLocaleString("en-IN")}
          caption="Lifetime collections recorded"
          icon={IndianRupee}
          currency
        />
        <Summary
          title="Donations Today"
          value={todayTotal.toLocaleString("en-IN")}
          caption="18 devotees contributed today"
          icon={CalendarDays}
          currency
        />
        <Summary
          title="Total Transactions"
          value={(
            1248 + donations.filter((item) => item.isNew).length
          ).toLocaleString("en-IN")}
          caption="Across all seva categories"
          icon={CreditCard}
        />
      </div>

      <section className="temple-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-4">
        <label className="relative min-w-0 flex-1">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-temple-slate"
          />
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            aria-label="Search by donor name or donation ID"
            placeholder="Search by donor name or donation ID..."
            className={`${inputClass} py-3 pl-10`}
          />
        </label>
        <select
          aria-label="Filter donation type"
          value={type}
          onChange={(event) => {
            setType(event.target.value);
            setPage(1);
          }}
          className="rounded-xl bg-temple-gray px-3.5 py-3 text-xs text-temple-ink outline-none sm:w-44"
        >
          {["All Types", ...donationTypes].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          aria-label="Filter payment status"
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          className="rounded-xl bg-temple-gray px-3.5 py-3 text-xs text-temple-ink outline-none sm:w-40"
        >
          <option>All Statuses</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-semibold text-temple-slate"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </section>

      <section className="temple-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-slate">
              <tr>
                {[
                  "Donation ID",
                  "Donor Name",
                  "Donation Type",
                  "Amount",
                  "Date",
                  "Payment Status",
                  "Action",
                ].map((label) => (
                  <th
                    key={label}
                    className={`px-4 py-3 ${label === "Action" ? "text-right" : ""}`}
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((donation) => (
                <tr
                  key={donation.id}
                  className="border-t border-temple-border-soft text-xs text-temple-slate hover:bg-[#fcfcfb]"
                >
                  <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-temple-gold-dark">
                    #{donation.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-medium text-temple-ink">
                    {donation.donor}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    {donation.type}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-temple-ink">
                    {formatAmount(donation.amount)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    {donation.date}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${donation.status === "Completed" ? "bg-[#e7f4e9] text-[#18743b]" : "bg-[#fff3dd] text-[#a56b00]"}`}
                    >
                      <i
                        className={`size-1.5 rounded-full ${donation.status === "Completed" ? "bg-[#18743b]" : "bg-[#a56b00]"}`}
                      />
                      {donation.status}
                    </span>
                  </td>
                  <td className="relative px-4 py-3.5 text-right">
                    <button
                      type="button"
                      aria-label={`Actions for ${donation.id}`}
                      aria-expanded={openActionId === donation.id}
                      onClick={() =>
                        setOpenActionId((current) =>
                          current === donation.id ? null : donation.id,
                        )
                      }
                      className="rounded-lg p-1.5 text-temple-brown hover:bg-temple-gray"
                    >
                      <MoreVertical size={17} />
                    </button>
                    {openActionId === donation.id && (
                      <div className="absolute right-8 top-1/2 z-10 w-28 -translate-y-1/2 rounded-xl border border-temple-border-soft bg-white p-1.5 text-left shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            setSelected(donation);
                            setOpenActionId(null);
                          }}
                          className="block w-full rounded-lg px-3 py-2 text-left text-xs text-temple-ink hover:bg-temple-gray"
                        >
                          View{" "}
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-12 text-center text-xs text-temple-slate"
                  >
                    No donations match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 bg-temple-gray px-4 py-3 text-xs text-temple-slate">
          <span>
            Showing{" "}
            <strong className="text-temple-ink">
              {rows.length ? (page - 1) * pageSize + 1 : 0} to{" "}
              {Math.min(page * pageSize, filtered.length)}
            </strong>{" "}
            of{" "}
            <strong className="text-temple-ink">
              {filtered.length === donations.length
                ? (
                  1248 + donations.filter((item) => item.isNew).length
                ).toLocaleString("en-IN")
                : filtered.length.toLocaleString("en-IN")}
            </strong>{" "}
            donations
          </span>
          <nav aria-label="Donation pages" className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              aria-label="Previous page"
              className="grid size-8 place-items-center rounded-lg text-temple-slate disabled:opacity-40"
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
                className={`grid size-8 place-items-center rounded-lg ${page === number ? "bg-temple-gold font-bold text-temple-ink" : "hover:bg-white"}`}
              >
                {number}
              </button>
            ))}
            {pageCount > 3 && <span className="px-1">…</span>}
            <button
              type="button"
              disabled={page >= pageCount}
              onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
              aria-label="Next page"
              className="grid size-8 place-items-center rounded-lg text-temple-slate disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </nav>
        </footer>
      </section>

      {selected !== undefined && (
        <DonationDialog
          donation={selected || undefined}
          onClose={() => setSelected(undefined)}
          onSave={addDonation}
        />
      )}
    </main>
  );
}
