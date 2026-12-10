import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  HandHeart,
  IndianRupee,
  CreditCard,
  CheckCircle2,
  Clock,
} from "lucide-react";

function InfoTile({ icon: Icon, label, children, className = "" }) {
  return (
    <div
      className={`flex min-w-0 items-center gap-3 rounded-xl bg-temple-gray p-3 ${className}`}
    >
      {Icon && (
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#eeece7] text-temple-brown">
          <Icon size={19} />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-xs font-semibold text-temple-brown">{label}</p>
        {children}
      </div>
    </div>
  );
}

function Value({ children, className = "" }) {
  return (
    <p
      className={`mt-1 break-words text-sm font-semibold text-temple-ink ${className}`}
    >
      {children}
    </p>
  );
}

function SectionTitle({ icon: Icon, children, trailing }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-temple-gray text-temple-gold-dark">
          <Icon size={21} />
        </span>
        <h2 className="text-base font-semibold tracking-tight text-temple-ink sm:text-lg">
          {children}
        </h2>
      </div>
      {trailing}
    </div>
  );
}

export default function ViewDonationPage({ donations = [] }) {
  const { donationId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const donation = donations.find((item) => item.id === donationId) || state?.donation;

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

  const statusTone =
    donation.status === "Completed"
      ? "bg-[#e7f4e9] text-[#18743b]"
      : "bg-[#fff3dd] text-[#a56b00]";

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <button
        onClick={() => navigate("/donation")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown hover:text-temple-gold-dark"
      >
        <ArrowLeft size={19} /> Back to Donations
      </button>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
              Donation Details
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${statusTone}`}
            >
              {donation.status === "Completed" && <CheckCircle2 size={15} />}
              {donation.status}
            </span>
          </div>
          <p className="mt-1 max-w-3xl text-xs text-temple-brown sm:text-sm">
            Review donation information and payment status.
          </p>
        </div>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[1.45fr_1fr]">
        <div className="space-y-5">
          <section className="temple-card p-4 sm:p-6">
            <SectionTitle icon={CalendarDays}>Donation Information</SectionTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoTile label="Donation ID">
                <Value className="text-lg sm:text-xl">#{donation.id}</Value>
              </InfoTile>
              <InfoTile icon={CalendarDays} label="Date & Time">
                <Value>{donation.date}</Value>
              </InfoTile>
              <InfoTile icon={HandHeart} label="Donor Name">
                <Value>{donation.donor}</Value>
              </InfoTile>
              <InfoTile label="Donation Type">
                <Value>{donation.type}</Value>
              </InfoTile>
            </div>
          </section>

          <section className="temple-card p-4 sm:p-6">
            <SectionTitle icon={CreditCard}>Payment Information</SectionTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoTile icon={IndianRupee} label="Amount">
                <Value className="text-lg sm:text-xl">
                  ₹{donation.amount.toLocaleString("en-IN")}
                </Value>
              </InfoTile>
              <InfoTile icon={Clock} label="Payment Status">
                <Value>{donation.status}</Value>
              </InfoTile>
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <section className="temple-card p-4 sm:p-6">
            <SectionTitle
              icon={HandHeart}
              trailing={
                <span className="rounded-lg bg-temple-cream px-3 py-1.5 text-xs font-semibold text-temple-gold-dark">
                  {donation.type}
                </span>
              }
            >
              Donation Summary
            </SectionTitle>
            <div className="rounded-xl bg-temple-gray p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-temple-gold-dark">
                Contribution Type
              </p>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-temple-ink sm:text-xl">
                {donation.type}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-temple-brown sm:text-sm">
                This donation contributes to the temple's{" "}
                {donation.type.toLowerCase()} activities and helps support the
                spiritual and maintenance needs of the mandir.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#eeece7] p-4">
              <div>
                <p className="text-xs font-semibold text-temple-brown">
                  Donation Amount
                </p>
                <p className="text-xs text-temple-gold-dark">
                  Recorded via Temple Management System
                </p>
              </div>
              <p className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
                ₹{donation.amount.toLocaleString("en-IN")}
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
