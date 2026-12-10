import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Banknote,
  CalendarDays,
  CheckCircle2,
  Download,
  HandCoins,
  Info,
  ReceiptText,
  ShieldCheck,
  Wallet,
} from "lucide-react";

const money = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

function Status({ value }) {
  const settled = value === "Settled";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${settled ? "bg-temple-green-soft text-temple-green" : "bg-temple-cream text-[#664600]"}`}
    >
      <i className="size-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}

function exportSettlement(settlement) {
  const rows = [
    ["Transaction ID", "Order ID", "Date", "Amount"],
    ...(settlement.transactions || []).map((item) => [
      item.id,
      item.orderId,
      item.date,
      item.amount,
    ]),
  ];
  const csv = rows
    .map((row) =>
      row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `${settlement.id}-statement.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function SettlementDetailsPage({ settlements = [] }) {
  const { settlementId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const settlement =
    settlements.find((item) => item.id === settlementId) || state?.settlement;
  if (!settlement)
    return (
      <main className="px-5 pb-8 pt-5 sm:px-7">
        <button
          onClick={() => navigate("/settlements")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown"
        >
          <ArrowLeft size={17} />
          Back to Settlements
        </button>
        <section className="temple-card mt-5 p-6">
          <h1 className="text-lg font-bold text-temple-ink">
            Settlement not found
          </h1>
          <p className="mt-1 text-xs text-temple-brown">
            This settlement may have been removed.
          </p>
        </section>
      </main>
    );

  const transactions = settlement.transactions || [];

  if (settlement.status === "Settled") {
    return (
      <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-sm text-temple-brown">
              <button
                onClick={() => navigate("/settlements")}
                className="inline-flex items-center gap-2 hover:text-temple-gold-dark"
              >
                <ArrowLeft size={17} />
                Back to Settlements
              </button>
              <span className="text-temple-slate">/</span>
              <span>#{settlement.id}</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
                Settlement Details
              </h1>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-temple-green">
                <i className="size-2 rounded-full bg-emerald-500" />
                Settled
              </span>
            </div>
          </div>
          <button
            onClick={() => exportSettlement(settlement)}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-temple-ink shadow-sm hover:bg-temple-gray"
          >
            <Download size={16} className="text-temple-gold-dark" />
            Export Statement
          </button>
        </header>
        <div className="grid items-start gap-5 xl:grid-cols-[1.45fr_0.85fr]">
          <div className="space-y-5">
            <section className="temple-card p-4 sm:p-5">
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-temple-border-soft pb-3">
                <h2 className="flex items-center gap-3 text-lg font-semibold text-temple-ink">
                  <span className="grid size-10 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark">
                    <Info size={20} />
                  </span>
                  Settlement Overview
                </h2>
                <span className="text-xs font-medium text-temple-brown">
                  ID: #{settlement.id}
                </span>
              </div>
              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown sm:text-xs">
                    Transaction Date
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-temple-ink">
                    <CalendarDays size={17} className="text-temple-slate" />
                    {settlement.transactionDate}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown sm:text-xs">
                    Settlement Date
                  </p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-temple-ink">
                    <CheckCircle2 size={17} className="text-temple-green" />
                    {settlement.settlementDate}
                    <span className="text-xs text-temple-green">
                      (Processed &amp; Disbursed)
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown sm:text-xs">
                    Payment Source
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-temple-ink">
                    <HandCoins size={17} className="text-temple-slate" />
                    {settlement.paymentSource || `${settlement.source} Gateway`}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown sm:text-xs">
                    Destination Bank Account
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-temple-ink">
                    <Banknote size={17} className="text-temple-slate" />
                    {settlement.bankAccount || "Registered Temple Bank Account"}
                  </p>
                </div>
              </div>
            </section>
            <section className="temple-card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-temple-border-soft p-4 sm:p-5">
                <div>
                  <h2 className="flex items-center gap-3 text-lg font-semibold text-temple-ink">
                    <span className="grid size-10 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark">
                      <ReceiptText size={20} />
                    </span>
                    Included Transactions
                  </h2>
                  <p className="mt-1 text-xs text-temple-brown">
                    {transactions.length} transactions bundled in this
                    settlement batch
                  </p>
                </div>
                <span className="rounded-lg bg-temple-gray px-3 py-1.5 text-xs font-semibold text-temple-brown">
                  Total: {money(settlement.amount)}
                </span>
              </div>
              <div className="overflow-x-auto p-3 sm:p-4">
                <table className="w-full min-w-[620px] border-collapse rounded-xl border border-temple-border-soft text-left">
                  <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
                    <tr>
                      {[
                        "Transaction ID",
                        "Receipt Ref",
                        "Date",
                        "Category",
                        "Amount",
                      ].map((label) => (
                        <th
                          key={label}
                          className={`px-3 py-3 ${label === "Amount" ? "text-right" : ""}`}
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((item) => (
                      <tr
                        key={item.id}
                        className="border-t border-temple-border-soft text-xs text-temple-brown"
                      >
                        <td className="whitespace-nowrap px-3 py-3.5 font-semibold text-temple-gold-dark">
                          #{item.id}
                        </td>
                        <td className="whitespace-nowrap px-3 py-3.5">
                          #{item.receiptId || item.orderId}
                        </td>
                        <td className="whitespace-nowrap px-3 py-3.5">
                          {item.date}
                        </td>
                        <td className="px-3 py-3.5">
                          <span className="whitespace-nowrap rounded-full bg-temple-gray px-2.5 py-1 font-semibold text-temple-ink">
                            {item.category || settlement.source}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-3.5 text-right text-sm font-semibold text-temple-ink">
                          {money(item.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
          <aside className="temple-card p-4 sm:p-5">
            <h2 className="mb-5 flex items-center gap-3 border-b border-temple-border-soft pb-3 text-lg font-semibold text-temple-ink">
              <span className="grid size-10 place-items-center rounded-xl bg-temple-green-soft text-temple-green">
                <Wallet size={20} />
              </span>
              Amount Breakdown
            </h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-3 text-temple-brown">
                <span>Total Transaction Amount</span>
                <strong className="text-base text-temple-ink">
                  {money(settlement.amount)}
                </strong>
              </div>
              <div className="flex items-center justify-between gap-3 text-temple-brown">
                <span>
                  Platform Commission{" "}
                  <span className="ml-1 rounded bg-temple-cream px-1.5 py-1 text-[10px] font-semibold text-temple-gold-dark">
                    0% FEE
                  </span>
                </span>
                <strong className="text-base text-temple-green">₹0</strong>
              </div>
              <div className="flex justify-between gap-3 border-t border-temple-border-soft pt-4 text-sm font-semibold text-temple-ink">
                <span>Net Settlement</span>
                <strong className="text-xl text-temple-gold-dark">
                  {money(settlement.amount)}
                </strong>
              </div>
            </div>
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                <ShieldCheck size={18} />
                Fully Settled
              </h3>
              <p className="mt-1 pl-7 text-xs leading-relaxed text-emerald-700">
                Disbursed directly to the registered temple bank account on{" "}
                {settlement.settlementDate}.
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-temple-gold-dark px-4 py-3 text-xs font-semibold text-white hover:opacity-90"
            >
              <ReceiptText size={17} />
              Download Payout Receipt (PDF)
            </button>
          </aside>
        </div>
      </main>
    );
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <button
        onClick={() => navigate("/settlements")}
        className="inline-flex items-center gap-2 rounded-lg bg-temple-gray px-3 py-2 text-xs font-semibold text-temple-slate hover:bg-[#ecece9]"
      >
        <ArrowLeft size={16} />
        Back to Settlements
      </button>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
              Settlement Details
            </h1>
            <Status value={settlement.status} />
          </div>
          <p className="mt-1 text-xs text-temple-slate sm:text-sm">
            Detailed breakdown and transactions for settlement #{settlement.id}.
          </p>
        </div>
        <button
          onClick={() => exportSettlement(settlement)}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-temple-ink shadow-sm hover:bg-temple-gray"
        >
          <Download size={16} />
          Export Statement
        </button>
      </header>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="temple-card p-4 sm:p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-base font-semibold text-temple-ink sm:text-lg">
              Settlement Information
            </h2>
            <span className="grid size-10 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark">
              <Info size={19} />
            </span>
          </div>
          <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-slate sm:text-xs">
                Settlement ID
              </p>
              <p className="mt-1 text-lg font-semibold text-temple-gold-dark">
                #{settlement.id}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-slate sm:text-xs">
                Payment Source
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-sm text-temple-ink">
                {settlement.source === "Donations" ? (
                  <HandCoins size={16} className="text-temple-gold-dark" />
                ) : (
                  <Wallet size={16} className="text-temple-gold-dark" />
                )}
                {settlement.source}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-slate sm:text-xs">
                Transaction Date
              </p>
              <p className="mt-1 text-sm text-temple-ink">
                {settlement.transactionDate}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-slate sm:text-xs">
                Settlement Date
              </p>
              <p className="mt-1 text-sm text-temple-ink">
                {settlement.settlementDate}
                {settlement.status === "Pending" && (
                  <strong className="ml-1 text-temple-gold-dark">
                    (Scheduled)
                  </strong>
                )}
              </p>
            </div>
          </div>
        </section>
        <section className="temple-card p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-temple-ink sm:text-lg">
              Amount Details
            </h2>
            <span className="grid size-10 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark">
              <Wallet size={19} />
            </span>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between gap-3 border-b border-temple-border-soft pb-2 text-temple-slate">
              <span>Total Transaction Amount</span>
              <strong className="text-base text-temple-ink">
                {money(settlement.amount)}
              </strong>
            </div>
            <div className="flex justify-between gap-3 border-b border-temple-border-soft pb-2 text-temple-slate">
              <span>Settlement Amount</span>
              <strong className="text-base text-temple-ink">
                {money(settlement.amount)}
              </strong>
            </div>
            <div className="flex items-center justify-between gap-3 text-temple-slate">
              <span>Status</span>
              <Status value={settlement.status} />
            </div>
          </div>
        </section>
      </div>
      <section className="temple-card overflow-hidden">
        <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
          <h2 className="text-base font-semibold text-temple-ink sm:text-lg">
            Included Transactions
          </h2>
          <span className="text-xs text-temple-slate">
            {transactions.length} {transactions.length === 1 ? "item" : "items"}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead className="bg-temple-gray text-[10px] font-semibold uppercase tracking-wide text-temple-slate">
              <tr>
                {["Transaction ID", "Order ID", "Date", "Amount"].map(
                  (label) => (
                    <th
                      key={label}
                      className={`px-4 py-3 ${label === "Amount" ? "text-right" : ""}`}
                    >
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-t border-temple-border-soft text-xs text-temple-slate"
                >
                  <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-temple-gold-dark">
                    #{transaction.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    #{transaction.orderId}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    {transaction.date}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right text-sm font-semibold text-temple-ink">
                    {money(transaction.amount)}
                  </td>
                </tr>
              ))}
              {!transactions.length && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-xs text-temple-slate"
                  >
                    Transaction records will appear here when available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
