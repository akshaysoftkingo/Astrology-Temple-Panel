import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CircleX,
  Copy,
  CreditCard,
  Download,
  Mail,
  Package,
  Phone,
  Printer,
  ReceiptText,
  UserRound,
} from "lucide-react";

function Label({ children }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown sm:text-xs">
      {children}
    </p>
  );
}

function Value({ children }) {
  return (
    <p className="mt-1 text-sm font-semibold text-temple-ink sm:text-base">
      {children}
    </p>
  );
}

function SectionHeading({ icon: Icon, children, trailing }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-temple-border-soft pb-3">
      <h2 className="flex items-center gap-2 text-base font-semibold text-temple-ink sm:text-lg">
        <Icon size={19} className="text-temple-gold-dark" />
        {children}
      </h2>
      {trailing}
    </div>
  );
}

export default function OrderDetailsPage({ orders = [], setOrders }) {
  const { orderId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const order = orders.find((item) => item.id === orderId) || state?.order;
  if (!order)
    return (
      <main className="px-5 pb-8 pt-5 sm:px-7">
        <h1 className="text-lg font-bold text-temple-ink">Order not found</h1>
        <p className="mt-1 text-xs text-temple-brown">
          This order may have been removed.
        </p>
        <button
          onClick={() => navigate("/orders")}
          className="mt-4 rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
        >
          Back to Orders
        </button>
      </main>
    );

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(order.transaction);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }
  function cancelOrder() {
    setOrders?.((current) =>
      current.map((item) =>
        item.id === order.id ? { ...item, status: "Cancelled" } : item,
      ),
    );
    navigate("/orders");
  }
  function downloadInvoice() {
    const lines = [
      "TEMPLE PRASAD ORDER INVOICE",
      `Order: #${order.id}`,
      `Date: ${order.date}`,
      `Devotee: ${order.devotee}`,
      `Item: ${order.item}`,
      `Quantity: ${order.quantity}`,
      `Total: Rs. ${order.amount}`,
      `Payment status: ${order.paymentStatus}`,
      `Transaction: ${order.transaction}`,
    ];
    const url = URL.createObjectURL(
      new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `${order.id}-invoice.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }
  const statusTone =
    order.status === "Confirmed" || order.status === "Pending"
      ? "bg-temple-cream text-[#664600]"
      : order.status === "Completed"
        ? "bg-[#edf2ff] text-temple-slate"
        : "bg-[#ffdcda] text-[#a60000]";
  const payTone =
    order.paymentStatus === "Paid"
      ? "bg-temple-green-soft text-temple-green"
      : "bg-temple-cream text-temple-gold-dark";
  const canCancel = order.status === "Confirmed" || order.status === "Pending";
  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate("/orders")}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-temple-gold-dark"
          >
            <ArrowLeft size={17} />
            Back to Orders
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
              Order Details
            </h1>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${statusTone}`}
            >
              <i className="mr-1.5 inline-block size-1.5 rounded-full bg-current" />
              {order.status}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-temple-border-soft bg-white px-3.5 py-2.5 text-xs font-semibold text-temple-ink hover:bg-temple-gray"
          >
            <Printer size={16} />
            Print Receipt
          </button>
          <button
            onClick={downloadInvoice}
            className="inline-flex items-center gap-2 rounded-xl bg-temple-gold-dark px-3.5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
          >
            <Download size={16} />
            Download Invoice
          </button>
        </div>
      </header>
      <div className="grid items-start gap-5 xl:grid-cols-[1.55fr_0.85fr]">
        <div className="space-y-5">
          <section className="temple-card p-4 sm:p-5">
            <SectionHeading
              icon={ReceiptText}
              trailing={
                <span className="text-sm font-semibold text-temple-brown">
                  #{order.id}
                </span>
              }
            >
              Order Information
            </SectionHeading>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Order ID</Label>
                <Value>#{order.id}</Value>
              </div>
              <div>
                <Label>Order Date</Label>
                <Value>{order.date}, 10:45 AM</Value>
              </div>
              <div>
                <Label>Order Status</Label>
                <p className="mt-1">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusTone}`}
                  >
                    {order.status}
                  </span>
                </p>
              </div>
              <div>
                <Label>Payment Method</Label>
                <Value>
                  <span className="inline-flex items-center gap-2">
                    <CreditCard size={16} className="text-temple-gold-dark" />
                    {order.paymentMethod}
                  </span>
                </Value>
              </div>
            </div>
          </section>
          <section className="temple-card p-4 sm:p-5">
            <SectionHeading
              icon={UserRound}
              trailing={
                <span className="rounded-full bg-temple-blue-soft px-3 py-1 text-xs font-semibold text-temple-slate">
                  Yajman Profile
                </span>
              }
            >
              Devotee Details
            </SectionHeading>
            <div className="flex items-center gap-3 rounded-xl bg-temple-gray p-3">
              <span className="grid size-11 place-items-center rounded-full bg-temple-gold text-base font-semibold text-temple-gold-dark">
                {order.devotee
                  .split(/\s+/)
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <div>
                <p className="text-base font-semibold text-temple-ink">
                  {order.devotee}
                </p>
                <p className="text-xs text-temple-brown">
                  Registered Devotee • ID: {order.devoteeId}
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Contact Number</Label>
                <Value>
                  <span className="inline-flex items-center gap-2">
                    <Phone size={15} />
                    {order.phone}
                  </span>
                </Value>
              </div>
              <div>
                <Label>Email Address</Label>
                <Value>
                  <span className="inline-flex items-center gap-2">
                    <Mail size={15} />
                    {order.email}
                  </span>
                </Value>
              </div>
            </div>
          </section>
          <section className="temple-card p-4 sm:p-5">
            <SectionHeading
              icon={Package}
              trailing={
                <span className="text-xs text-temple-brown">
                  Total Items:{" "}
                  <strong className="text-temple-ink">{order.quantity}</strong>
                </span>
              }
            >
              Ordered Prasad Items
            </SectionHeading>
            <div className="overflow-x-auto rounded-xl border border-temple-border-soft">
              <table className="w-full min-w-[420px] text-left text-xs">
                <thead className="bg-temple-gray text-temple-brown">
                  <tr>
                    <th className="px-3 py-3">Prasad Item</th>
                    <th className="px-3 py-3 text-right">Quantity</th>
                    <th className="px-3 py-3 text-right">Unit Price</th>
                    <th className="px-3 py-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-3 py-3">
                      <p className="font-semibold text-temple-ink">
                        {order.item}
                      </p>
                      <p className="mt-0.5 text-temple-brown">
                        {order.description}
                      </p>
                    </td>
                    <td className="px-3 py-3 text-right">{order.quantity}</td>
                    <td className="px-3 py-3 text-right">
                      ₹
                      {Math.round(order.amount / order.quantity).toLocaleString(
                        "en-IN",
                      )}
                    </td>
                    <td className="px-3 py-3 text-right font-semibold text-temple-ink">
                      ₹{order.amount.toLocaleString("en-IN")}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
        <aside className="space-y-5">
          <section className="temple-card p-4 sm:p-5">
            <SectionHeading icon={CreditCard}>Payment Summary</SectionHeading>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between gap-3 text-temple-brown">
                <span>
                  Subtotal ({order.quantity}{" "}
                  {order.quantity === 1 ? "item" : "items"})
                </span>
                <span className="text-temple-ink">
                  ₹{order.amount.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between gap-3 text-temple-brown">
                <span>Temple Offering Tax</span>
                <span className="text-temple-ink">₹0</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-temple-border-soft pb-3 text-temple-brown">
                <span>Payment Status</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${payTone}`}
                >
                  {order.paymentStatus}
                </span>
              </div>
              <div className="flex justify-between gap-3 border-b border-temple-border-soft py-1 pb-3 text-sm font-semibold text-temple-ink">
                <span>Total Amount</span>
                <span className="text-temple-gold-dark">
                  ₹{order.amount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
            <div className="mt-4">
              <Label>Transaction Reference</Label>
              <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-temple-gray px-3 py-2.5">
                <span className="break-all font-mono text-xs text-temple-ink">
                  {order.transaction}
                </span>
                <button
                  onClick={copyReference}
                  aria-label="Copy transaction reference"
                  className="shrink-0 rounded-md p-1 text-temple-brown hover:bg-white"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>
          </section>
          <section className="temple-card space-y-2 p-4">
            <button
              onClick={() => navigate("/orders")}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-temple-gray px-4 py-3 text-xs font-semibold text-temple-ink hover:bg-[#ecece9]"
            >
              <ArrowLeft size={16} />
              Back to Orders
            </button>
            {canCancel && (
              <button
                onClick={cancelOrder}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffdcda] px-4 py-3 text-xs font-semibold text-[#a60000] hover:bg-[#ffd0cd]"
              >
                <CircleX size={16} />
                Cancel Order
              </button>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
}
