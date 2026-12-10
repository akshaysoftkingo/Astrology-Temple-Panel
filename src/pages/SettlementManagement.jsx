import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  HandCoins,
  Hourglass,
  MoreVertical,
  RefreshCw,
  Search,
  Wallet,
} from "lucide-react";

const inputClass =
  "rounded-xl bg-temple-gray px-3.5 py-3 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/40";
const statuses = ["Pending", "Settled"];
const sources = ["Prasad Orders", "Donations"];
const formatAmount = (amount) => `₹${amount.toLocaleString("en-IN")}`;

function Summary({ title, amount, caption, icon: Icon, tone }) {
  return (
    <section className="temple-card flex min-h-[118px] items-center justify-between gap-3 p-4 sm:p-5">
      <div>
        <h2 className="text-[10px] font-semibold uppercase tracking-wide text-temple-slate sm:text-xs">
          {title}
        </h2>
        <p className="mt-2 text-2xl font-bold leading-none text-temple-ink sm:text-3xl">
          {formatAmount(amount)}
        </p>
        <p className="mt-2 text-xs text-temple-slate">{caption}</p>
      </div>
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-xl ${tone}`}
      >
        <Icon size={21} />
      </span>
    </section>
  );
}

function exportStatement(rows) {
  const columns = [
    "id",
    "transactionDate",
    "source",
    "amount",
    "settlementDate",
    "status",
  ];
  const csv = [
    columns.join(","),
    ...rows.map((row) =>
      columns
        .map((key) => `"${String(row[key]).replaceAll('"', '""')}"`)
        .join(","),
    ),
  ].join("\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "settlement-statement.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function SettlementManagement({ settlements = [] }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Statuses");
  const [source, setSource] = useState("All Sources");
  const [page, setPage] = useState(1);
  const [openMenu, setOpenMenu] = useState(null);
  const pageSize = 8;
  const filtered = useMemo(
    () =>
      settlements.filter(
        (item) =>
          (!search.trim() ||
            `${item.id} ${item.source}`
              .toLowerCase()
              .includes(search.trim().toLowerCase())) &&
          (status === "All Statuses" || item.status === status) &&
          (source === "All Sources" || item.source === source),
      ),
    [settlements, search, status, source],
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const change = (setter) => (event) => {
    setter(event.target.value);
    setPage(1);
  };

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
            Settlement Management
          </h1>
          <p className="mt-1 text-xs text-temple-brown sm:text-sm">
            View payments and settlement records for your temple.
          </p>
        </div>
        <button
          onClick={() => exportStatement(settlements)}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-temple-ink shadow-sm hover:bg-temple-gray"
        >
          <Download size={16} />
          Export Statement
        </button>
      </header>
      <div className="grid gap-3 md:grid-cols-3">
        <Summary
          title="Total collected"
          amount={245000}
          caption="Gross revenue from temple offerings"
          icon={Wallet}
          tone="bg-temple-cream text-temple-gold-dark"
        />
        <Summary
          title="Settled amount"
          amount={210000}
          caption="Disbursed to registered temple account"
          icon={BadgeCheck}
          tone="bg-temple-blue-soft text-temple-slate"
        />
        <Summary
          title="Pending settlement"
          amount={35000}
          caption="Next settlement scheduled for 25 Oct 2026"
          icon={Hourglass}
          tone="bg-temple-cream text-temple-gold-dark"
        />
      </div>
      <section className="temple-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-temple-slate"
          />
          <input
            value={search}
            onChange={change(setSearch)}
            aria-label="Search settlement ID or source"
            placeholder="Search by Settlement ID or Source..."
            className={`${inputClass} w-full py-3 pl-10`}
          />
        </label>
        <select
          aria-label="Filter by settlement status"
          value={status}
          onChange={change(setStatus)}
          className={`${inputClass} sm:w-44`}
        >
          <option>All Statuses</option>
          {statuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          aria-label="Filter by payment source"
          value={source}
          onChange={change(setSource)}
          className={`${inputClass} sm:w-44`}
        >
          <option>All Sources</option>
          {sources.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => {
            setSearch("");
            setStatus("All Statuses");
            setSource("All Sources");
            setPage(1);
          }}
          aria-label="Reset settlement filters"
          title="Reset filters"
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-temple-gray text-temple-slate hover:bg-[#ecece9]"
        >
          <RefreshCw size={17} />
        </button>
      </section>
      <section className="temple-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-slate">
              <tr>
                {[
                  "Settlement ID",
                  "Transaction date",
                  "Payment source",
                  "Amount",
                  "Settlement date",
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
              {rows.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-temple-border-soft text-xs text-temple-brown hover:bg-[#fcfcfb]"
                >
                  <td className="whitespace-nowrap px-4 py-4 font-semibold text-temple-gold-dark">
                    #{item.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-temple-slate">
                    {item.transactionDate}
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-temple-gray px-2.5 py-1 text-xs font-semibold text-temple-ink">
                      {item.source === "Donations" ? (
                        <HandCoins
                          size={14}
                          className="text-temple-gold-dark"
                        />
                      ) : (
                        <Wallet size={14} className="text-temple-gold-dark" />
                      )}
                      {item.source}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-base font-bold text-temple-ink">
                    {formatAmount(item.amount)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-temple-ink">
                    {item.settlementDate}
                    {item.status === "Pending" && (
                      <span className="mt-0.5 block text-xs font-semibold text-temple-gold-dark">
                        (Scheduled)
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${item.status === "Settled" ? "bg-temple-blue-soft text-[#45536d]" : "bg-temple-cream text-[#664600]"}`}
                    >
                      <i className="size-1.5 rounded-full bg-current" />
                      {item.status}
                    </span>
                  </td>
                  <td className="relative px-4 py-4 text-right">
                    <button
                      type="button"
                      aria-label={`Actions for ${item.id}`}
                      aria-expanded={openMenu === item.id}
                      onClick={() =>
                        setOpenMenu((current) =>
                          current === item.id ? null : item.id,
                        )
                      }
                      className="rounded-lg p-1.5 text-temple-brown hover:bg-temple-gray"
                    >
                      <MoreVertical size={17} />
                    </button>
                    {openMenu === item.id && (
                      <div className="absolute right-8 top-1/2 z-10 w-28 -translate-y-1/2 rounded-xl border border-temple-border-soft bg-white p-1.5 text-left shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            navigate(`/settlements/${item.id}`, {
                              state: { settlement: item },
                            });
                            setOpenMenu(null);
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
                    colSpan={7}
                    className="px-4 py-12 text-center text-xs text-temple-slate"
                  >
                    No settlements match your search and filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-temple-slate">
          <span>
            Showing{" "}
            <strong className="text-temple-ink">
              {rows.length ? (page - 1) * pageSize + 1 : 0} to{" "}
              {Math.min(page * pageSize, filtered.length)}
            </strong>{" "}
            of <strong className="text-temple-ink">{filtered.length}</strong>{" "}
            settlements
          </span>
          <nav
            aria-label="Settlement pages"
            className="flex items-center gap-1"
          >
            <button
              disabled={page <= 1}
              onClick={() => setPage((n) => Math.max(1, n - 1))}
              aria-label="Previous page"
              className="grid size-8 place-items-center rounded-lg disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from(
              { length: Math.min(pageCount, 3) },
              (_, index) => index + 1,
            ).map((n) => (
              <button
                key={n}
                onClick={() => setPage(n)}
                aria-current={page === n ? "page" : undefined}
                className={`grid size-8 place-items-center rounded-lg ${page === n ? "bg-temple-gold font-bold text-temple-ink" : "hover:bg-temple-gray"}`}
              >
                {n}
              </button>
            ))}
            {pageCount > 3 && (
              <>
                <span className="px-1">…</span>
                <button
                  onClick={() => setPage(pageCount)}
                  className="grid size-8 place-items-center rounded-lg"
                >
                  {pageCount}
                </button>
              </>
            )}
            <button
              disabled={page >= pageCount}
              onClick={() => setPage((n) => Math.min(pageCount, n + 1))}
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
