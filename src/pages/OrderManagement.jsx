import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Archive,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Hourglass,
  MoreVertical,
  Search,
} from "lucide-react";

const inputClass =
  "rounded-xl bg-temple-gray px-3.5 py-3 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/40";

const orderStatuses = ["Confirmed", "Pending", "Completed", "Cancelled"];

const paymentStatuses = ["Paid", "Pending", "Failed"];

function Summary({ title, value, caption, icon: Icon, tone }) {
  return (
    <section className="temple-card flex min-h-[104px] items-center justify-between gap-3 p-4 sm:p-5">
      <div>
        <h2 className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown sm:text-xs">
          {title}
        </h2>
        <p className="mt-1 text-2xl font-bold leading-none text-temple-ink">
          {value.toLocaleString("en-IN")}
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

function Badge({ value, type = "order" }) {
  const tone =
    type === "payment"
      ? value === "Paid"
        ? "bg-[#edf2ff] text-temple-slate"
        : "bg-temple-cream text-temple-gold-dark"
      : value === "Confirmed" || value === "Pending"
        ? "bg-temple-cream text-[#664600]"
        : value === "Completed"
          ? "bg-[#edf2ff] text-temple-slate"
          : "bg-[#ffdcda] text-[#a60000]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${tone}`}
    >
      {value}
    </span>
  );
}

function exportOrders(orders) {
  const fields = [
    "id",
    "devotee",
    "item",
    "date",
    "amount",
    "paymentStatus",
    "status",
  ];
  const csv = [
    fields.join(","),
    ...orders.map((order) =>
      fields
        .map((field) => `"${String(order[field]).replaceAll('"', '""')}"`)
        .join(","),
    ),
  ].join("\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "temple-orders.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function OrderManagement({ orders = [] }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Order Statuses");
  const [payment, setPayment] = useState("All Payment Statuses");
  const [page, setPage] = useState(1);
  const [openMenu, setOpenMenu] = useState(null);
  const pageSize = 8;
  const filtered = useMemo(
    () =>
      orders.filter(
        (order) =>
          (!search.trim() ||
            `${order.id} ${order.devotee}`
              .toLowerCase()
              .includes(search.trim().toLowerCase())) &&
          (status === "All Order Statuses" || order.status === status) &&
          (payment === "All Payment Statuses" ||
            order.paymentStatus === payment),
      ),
    [orders, search, status, payment],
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
            Order Management
          </h1>
          <p className="mt-1 text-xs text-temple-brown sm:text-sm">
            View and manage Prasad orders received by your temple.
          </p>
        </div>
        <button
          onClick={() => exportOrders(orders)}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-temple-ink shadow-sm hover:bg-temple-gray"
        >
          <Download size={16} />
          Export
        </button>
      </header>
      <div className="grid gap-3 md:grid-cols-3">
        <Summary
          title="Total orders"
          value={256 + orders.filter((item) => item.isNew).length}
          caption="Cumulative sanctified dispatches"
          icon={Archive}
          tone="bg-[#fff2dc] text-temple-gold-dark"
        />
        <Summary
          title="Pending orders"
          value={
            18 +
            orders.filter((item) => item.isNew && item.status === "Pending")
              .length
          }
          caption="Requires ritual preparation"
          icon={Hourglass}
          tone="bg-[#fff2dc] text-temple-gold-dark"
        />
        <Summary
          title="Completed orders"
          value={
            220 +
            orders.filter((item) => item.isNew && item.status === "Completed")
              .length
          }
          caption="Dispatched & devotee acknowledged"
          icon={CheckCircle2}
          tone="bg-[#edf2ff] text-temple-slate"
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
            onChange={change(setSearch)}
            aria-label="Search order ID or devotee name"
            placeholder="Search by Order ID or Devotee Name..."
            className={`${inputClass} w-full py-3 pl-10`}
          />
        </label>
        <select
          aria-label="Filter by order status"
          value={status}
          onChange={change(setStatus)}
          className={`${inputClass} sm:w-48`}
        >
          <option>All Order Statuses</option>
          {orderStatuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          aria-label="Filter by payment status"
          value={payment}
          onChange={change(setPayment)}
          className={`${inputClass} sm:w-48`}
        >
          <option>All Payment Statuses</option>
          {paymentStatuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </section>
      <section className="temple-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[14%]" /> {/* Order ID */}
              <col className="w-[16%]" /> {/* Devotee name */}
              <col className="w-[24%]" /> {/* Prasad items */}
              <col className="w-[15%]" /> {/* Order date */}
              <col className="w-[16%]" /> {/* Total amount */}
              <col className="w-[16%]" /> {/* Payment status */}
              <col className="w-[10%]" /> {/* Order status */}
              <col className="w-[10%]" /> {/* Action */}
            </colgroup>
            <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
              <tr>
                {[
                  "Order ID",
                  "Devotee name",
                  "Prasad items",
                  "Order date",
                  "Total amount",
                  "Payment status",
                  "Order status",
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
              {rows.map((order) => (
                <tr
                  key={order.id}
                  className="border-t border-temple-border-soft text-xs text-temple-brown hover:bg-[#fcfcfb]"
                >
                  <td className="truncate whitespace-nowrap px-4 py-3.5 font-semibold text-temple-gold-dark">
                    #{order.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="flex min-w-0 items-center gap-2 text-sm text-temple-ink">
                      <i className="grid size-8 shrink-0 place-items-center rounded-full bg-temple-gray text-xs not-italic">
                        {order.devotee
                          .split(/\s+/)
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </i>
                      <span className="truncate">{order.devotee}</span>
                    </span>
                  </td>
                  <td className="truncate whitespace-nowrap px-4 py-3.5 text-sm text-temple-ink">
                    {order.item}
                  </td>
                  <td className="truncate whitespace-nowrap px-4 py-3.5">
                    {order.date}
                  </td>
                  <td className="truncate whitespace-nowrap px-4 py-3.5 text-sm font-semibold text-temple-ink">
                    ₹{order.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <Badge value={order.paymentStatus} type="payment" />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <Badge value={order.status} />
                  </td>
                  <td className="relative px-4 py-3.5 text-right">
                    <button
                      type="button"
                      aria-label={`Actions for ${order.id}`}
                      aria-expanded={openMenu === order.id}
                      onClick={() =>
                        setOpenMenu((current) =>
                          current === order.id ? null : order.id,
                        )
                      }
                      className="rounded-lg p-1.5 text-temple-brown hover:bg-temple-gray"
                    >
                      <MoreVertical size={17} />
                    </button>
                    {openMenu === order.id && (
                      <div className="absolute right-8 top-1/2 z-10 w-28 -translate-y-1/2 rounded-xl border border-temple-border-soft bg-white p-1.5 text-left shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            navigate(`/orders/${order.id}`, {
                              state: { order },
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
                    colSpan={8}
                    className="px-4 py-12 text-center text-xs text-temple-slate"
                  >
                    No orders match your search and filters.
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
            orders
          </span>
          <nav aria-label="Order pages" className="flex items-center gap-1">
            <button
              disabled={page <= 1}
              onClick={() => setPage((n) => Math.max(1, n - 1))}
              aria-label="Previous page"
              className="grid size-8 place-items-center rounded-lg disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from(
              { length: Math.min(3, pageCount) },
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
