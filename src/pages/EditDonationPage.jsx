import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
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

export default function EditDonationPage({ donations = [], setDonations }) {
  const { donationId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const donation = donations.find((item) => item.id === donationId) || state?.donation;

  const [draft, setDraft] = useState(
    donation
      ? {
        donor: donation.donor,
        type: donation.type,
        amount: donation.amount,
        status: donation.status,
      }
      : {
        donor: "",
        type: donationTypes[0],
        amount: "",
        status: "Completed",
      }
  );

  if (!donation) {
    return (
      <main className="px-5 py-8 sm:px-7">
        <button
          onClick={() => navigate("/donation")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown"
        >
          <ArrowLeft size={18} /> Back to Donations
        </button>
        <section className="temple-card mt-5 p-8 text-center">
          <h1 className="text-lg font-bold text-temple-ink">
            Donation not found
          </h1>
          <p className="mt-2 text-xs text-temple-slate">
            This donation may have been removed.
          </p>
        </section>
      </main>
    );
  }

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function save(event) {
    event.preventDefault();
    setDonations((current) =>
      current.map((item) =>
        item.id === donation.id
          ? {
            ...item,
            donor: draft.donor,
            type: draft.type,
            amount: Number(draft.amount),
            status: draft.status,
          }
          : item
      )
    );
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
          Edit Donation
        </h1>
        <p className="mt-1 text-xs text-temple-brown sm:text-sm">
          Update donation details and payment status.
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
            Save Changes
          </PrimaryActionButton>
        </footer>
      </form>
    </main>
  );
}
