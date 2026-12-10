import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Award,
  CheckCircle2,
  Cookie,
  Droplet,
  Gift,
  MoreVertical,
  MinusCircle,
  Plus,
  Search,
  Sparkles,
  Utensils,
} from "lucide-react";

import PrimaryActionButton from "../components/PrimaryActionButton.jsx";

const fieldClass =
  "w-full rounded-xl border border-temple-border-soft bg-white px-3.5 py-2.5 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/40";

const iconMap = {
  cookie: Cookie,
  drop: Droplet,
  gift: Gift,
  award: Award,
  lotus: Gift,
  meal: Utensils,
  dots: Sparkles,
};

function SummaryCard({ title, count, icon: Icon, tone }) {
  return (
    <section className="temple-card flex min-h-[92px] items-center justify-between p-4 sm:p-5">
      <div>
        <h2 className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
          {title}
        </h2>
        <p className="mt-1 text-2xl font-bold leading-none text-temple-ink">
          {count}
        </p>
      </div>
      <span className={`grid size-11 place-items-center rounded-xl ${tone}`}>
        <Icon size={21} />
      </span>
    </section>
  );
}

export default function PrasadManagement({ prasadItems = [], setPrasadItems }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [openMenu, setOpenMenu] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const availableCount = prasadItems.filter((item) => item.available).length;
  const unavailableCount = prasadItems.length - availableCount;
  const filteredItems = useMemo(
    () =>
      prasadItems.filter((item) => {
        const matchesSearch = `${item.name} ${item.description}`
          .toLowerCase()
          .includes(search.trim().toLowerCase());
        const matchesStatus =
          status === "All Status" ||
          (status === "Available" ? item.available : !item.available);
        return matchesSearch && matchesStatus;
      }),
    [prasadItems, search, status],
  );
  const pageCount = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const visibleItems = filteredItems.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  function resetFilters() {
    setSearch("");
    setStatus("All Status");
    setPage(1);
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
            Prasad Management
          </h1>
          <p className="mt-1 whitespace-nowrap text-xs leading-5 text-temple-brown sm:text-sm">
            Manage prasad items and offerings available at your temple.
          </p>
        </div>
        <PrimaryActionButton icon={Plus} onClick={() => navigate("/prasad/new")}>
          Add Prasad
        </PrimaryActionButton>
      </header>

      <div className="grid gap-3 md:grid-cols-3">
        <SummaryCard
          title="Total Prasad Items"
          count={prasadItems.length}
          icon={Utensils}
          tone="bg-temple-gray text-temple-gold-dark"
        />
        <SummaryCard
          title="Available Items"
          count={availableCount}
          icon={CheckCircle2}
          tone="bg-temple-gray text-temple-green"
        />
        <SummaryCard
          title="Unavailable Items"
          count={unavailableCount}
          icon={MinusCircle}
          tone="bg-temple-gray text-temple-slate"
        />
      </div>

      <section className="temple-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
        <label className="relative min-w-0 flex-1">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-temple-brown"
          />
          <input
            aria-label="Search prasad"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search by prasad name..."
            className={`${fieldClass} py-3 pl-10`}
          />
        </label>
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          className={`${fieldClass} sm:w-48 sm:py-3`}
        >
          {["All Status", "Available", "Unavailable"].map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
        <div className="flex items-center justify-between gap-3 whitespace-nowrap text-xs text-temple-brown sm:justify-end">
          <span>
            Showing {visibleItems.length ? (page - 1) * pageSize + 1 : 0}–
            {Math.min(page * pageSize, filteredItems.length)} of{" "}
            {filteredItems.length} items
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-temple-gold-dark"
          >
            Reset
          </button>
        </div>
      </section>

      <section className="temple-card overflow-visible">
        <div className="overflow-x-auto rounded-xl">
          <table className="w-full min-w-[620px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[35%]" /> {/* Prasad Name */}
              <col className="w-[27%]" /> {/* Price */}
              <col className="w-[24%]" /> {/* Status */}
              <col className="w-[14%]" /> {/* Actions */}
            </colgroup>
            <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
              <tr>
                <th className="px-4 py-3.5">Prasad Name</th>
                <th className="px-4 py-3.5">Price</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleItems.map((item) => {
                const Icon = iconMap[item.icon] || Cookie;
                return (
                  <tr
                    key={item.id}
                    className="border-t border-temple-border-soft text-xs text-temple-brown"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid size-9 shrink-0 place-items-center rounded-xl ${item.icon === "drop" || item.icon === "lotus"
                            ? "bg-[#e8edfb] text-temple-slate"
                            : item.available
                              ? "bg-[#fff2dc] text-temple-gold-dark"
                              : "bg-[#e9e9e7] text-temple-brown"
                            }`}
                        >
                          <Icon size={18} />
                        </span>
                        <span className="min-w-0">
                          <strong className="block truncate text-sm font-semibold text-temple-ink">
                            {item.name}
                          </strong>
                          <span className="mt-0.5 block text-xs">
                            {item.description}
                          </span>
                        </span>
                      </div>
                    </td>
                    <td className="truncate whitespace-nowrap px-4 py-3.5 text-sm font-bold text-temple-ink">
                      ₹{item.price}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${item.available
                          ? "bg-[#e8f5e9] text-[#168047]"
                          : "bg-[#e9e9e7] text-temple-brown"
                          }`}
                      >
                        <i
                          className={`size-1.5 rounded-full ${item.available ? "bg-[#168047]" : "bg-temple-slate"
                            }`}
                        />
                        {item.available ? "Available" : "Unavailable"}
                      </span>
                    </td>
                    <td className="relative px-4 py-3.5 text-right">
                      <button
                        type="button"
                        aria-label={`Actions for ${item.name}`}
                        aria-expanded={openMenu === item.id}
                        onClick={() =>
                          setOpenMenu(openMenu === item.id ? null : item.id)
                        }
                        className="rounded-lg p-1.5 text-temple-brown hover:bg-temple-gray"
                      >
                        <MoreVertical size={17} />
                      </button>
                      {openMenu === item.id && (
                        <div className="absolute right-8 top-1/2 z-10 w-40 -translate-y-1/2 rounded-xl border border-temple-border-soft bg-white p-1.5 text-left shadow-lg">
                          <button
                            type="button"
                            onClick={() => {
                              navigate(`/prasad/${item.id}/edit`, { state: { prasad: item } });
                              setOpenMenu(null);
                            }}
                            className="block w-full rounded-lg px-3 py-2 text-left text-xs text-temple-ink hover:bg-temple-gray"
                          >
                            Edit prasad
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setPrasadItems((current) =>
                                current.map((entry) =>
                                  entry.id === item.id
                                    ? { ...entry, available: !entry.available }
                                    : entry,
                                ),
                              );
                              setOpenMenu(null);
                            }}
                            className="block w-full rounded-lg px-3 py-2 text-left text-xs text-temple-ink hover:bg-temple-gray"
                          >
                            Mark {item.available ? "unavailable" : "available"}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
              {!visibleItems.length && (
                <tr>
                  <td
                    colSpan="4"
                    className="px-4 py-12 text-center text-xs text-temple-brown"
                  >
                    No prasad items match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-temple-brown">
          <span>Updated today at 06:00 AM after Morning Mangala Aarti</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              className="rounded-lg bg-temple-gray px-3 py-2 disabled:opacity-50"
            >
              Previous
            </button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (number) => (
                <button
                  key={number}
                  type="button"
                  aria-current={page === number ? "page" : undefined}
                  onClick={() => setPage(number)}
                  className={`grid size-8 place-items-center rounded-lg ${page === number ? "bg-temple-gold font-bold text-white" : "hover:bg-temple-gray"}`}
                >
                  {number}
                </button>
              ),
            )}
            <button
              type="button"
              disabled={page >= pageCount}
              onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
              className="rounded-lg bg-temple-gray px-3 py-2 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}
