import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";

const inputClass =
  "w-full rounded-xl border border-temple-border-soft bg-white px-3.5 py-2.5 text-xs text-temple-ink outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-temple-gold/40";

const donationTypes = [
  "Annadanam",
  "Temple Maintenance",
  "General Donation",
  "Festival Donation",
];

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-temple-ink">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function AddDonationPage({ setDonations }) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState({
    donor: "",
    type: donationTypes[0],
    amount: "",
    status: "Completed",
  });

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function save(event) {
    event.preventDefault();
    const now = new Date();
    const date = `${now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}, ${now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;
    const donation = {
      ...draft,
      id: `DON-${Date.now().toString().slice(-4)}`,
      date,
      amount: Number(draft.amount),
      isNew: true,
    };
    setDonations((current) => [donation, ...current]);
    navigate("/donation");
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <button
        type="button"
        onClick={() => navigate("/donation")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-temple-gold-dark hover:text-temple-ink"
      >
        <ArrowLeft size={18} /> Back to Donations
      </button>
      <header>
        <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
          Add New Donation
        </h1>
        <p className="mt-1 text-xs text-temple-brown sm:text-sm">
          Record a new donation received by your temple.
        </p>
      </header>

      <form onSubmit={save} className="space-y-5">
        <section className="temple-card space-y-5 p-5 sm:p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Donor Name">
              <input
                required
                autoFocus
                value={draft.donor}
                onChange={(event) => update("donor", event.target.value)}
                placeholder="e.g., Rajesh Kumar"
                className={inputClass}
              />
            </Field>
            <Field label="Donation Type">
              <select
                value={draft.type}
                onChange={(event) => update("type", event.target.value)}
                className={inputClass}
              >
                {donationTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </Field>
            <Field label="Amount (₹)">
              <input
                required
                min="1"
                step="1"
                type="number"
                value={draft.amount}
                onChange={(event) => update("amount", event.target.value)}
                placeholder="101"
                className={inputClass}
              />
            </Field>
            <Field label="Payment Status">
              <select
                value={draft.status}
                onChange={(event) => update("status", event.target.value)}
                className={inputClass}
              >
                <option>Completed</option>
                <option>Pending</option>
              </select>
            </Field>
          </div>
        </section>

        <footer className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => navigate("/donation")}
            className="rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
          >
            Cancel
          </button>
          <PrimaryActionButton type="submit" icon={Check}>
            Add Donation
          </PrimaryActionButton>
        </footer>
      </form>
    </main>
  );
}
