import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarClock,
  Check,
  CheckCircle2,
  CircleX,
  Clock3,
  Copy,
  Flame,
  Info,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sunrise,
  Ticket,
  UserRound,
  UsersRound,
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

export default function BookingDetailsPage({ bookings = [], setBookings }) {
  const { bookingId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const booking =
    bookings.find((item) => item.id === bookingId) || state?.booking;

  if (!booking) {
    return (
      <main className="px-5 py-8 sm:px-7">
        <button
          onClick={() => navigate("/bookings")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown"
        >
          <ArrowLeft size={18} /> Back to Bookings
        </button>
        <section className="temple-card mt-5 p-8 text-center">
          <h1 className="text-lg font-bold text-temple-ink">
            Booking not found
          </h1>
          <p className="mt-2 text-xs text-temple-slate">
            This booking may have been removed.
          </p>
        </section>
      </main>
    );
  }

  function cancelBooking() {
    setBookings?.((current) =>
      current.map((item) =>
        item.id === booking.id ? { ...item, status: "Cancelled" } : item,
      ),
    );
    navigate("/bookings");
  }
  async function copyBookingId() {
    try {
      await navigator.clipboard.writeText(`#${booking.id}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }
  const canCancel =
    booking.status === "Confirmed" || booking.status === "Pending";
  const statusTone =
    booking.status === "Confirmed"
      ? "bg-[#edf2ff] text-[#755400]"
      : booking.status === "Pending"
        ? "bg-temple-cream text-[#664600]"
        : booking.status === "Completed"
          ? "bg-[#e8e8e6] text-temple-brown"
          : "bg-[#ffdcda] text-[#a60000]";

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <button
        onClick={() => navigate("/bookings")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown hover:text-temple-gold-dark"
      >
        <ArrowLeft size={19} /> Back to Bookings
      </button>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
              Booking Details
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${statusTone}`}
            >
              {booking.status === "Confirmed" && <CheckCircle2 size={15} />}{" "}
              {booking.status}
            </span>
          </div>
          <p className="mt-1 max-w-3xl text-xs text-temple-brown sm:text-sm">
            Review devotee booking and ritual arrangement information for the
            scheduled ceremony.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl bg-temple-gray px-3.5 py-2.5 text-xs font-semibold text-temple-brown">
          <CalendarClock size={16} className="text-temple-gold-dark" /> Last
          synced: {booking.bookingDate}, 09:15 AM
        </div>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[1.45fr_1fr]">
        <div className="space-y-5">
          <section className="temple-card p-4 sm:p-6">
            <SectionTitle icon={Ticket}>Booking Information</SectionTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoTile label="Booking ID">
                <div className="flex items-center justify-between gap-2">
                  <Value className="text-lg sm:text-xl">#{booking.id}</Value>
                  <button
                    onClick={copyBookingId}
                    aria-label="Copy booking ID"
                    className="rounded-md p-1.5 text-temple-brown hover:bg-white"
                  >
                    {copied ? <Check size={17} /> : <Copy size={17} />}
                  </button>
                </div>
              </InfoTile>
              <InfoTile label="Booking Date">
                <Value>{booking.bookingDate}</Value>
              </InfoTile>
              <InfoTile icon={Clock3} label="Puja Date & Time">
                <Value>
                  {booking.pujaDate}, {booking.time}
                </Value>
              </InfoTile>
              <InfoTile icon={Sunrise} label="Ritual Duration / Slot">
                <Value>
                  {booking.slot || "Morning Muhurat"}{" "}
                  <span className="text-xs font-normal text-temple-brown">
                    ({booking.time} – 12:00 PM)
                  </span>
                </Value>
              </InfoTile>
              <div className="rounded-xl bg-temple-gray p-3 sm:col-span-2">
                <p className="text-xs font-semibold text-temple-brown">
                  Current Lifecycle Status
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-temple-ink sm:text-sm">
                    {booking.status === "Confirmed"
                      ? "Slots Reserved & Devotee Verified"
                      : booking.status}
                  </p>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-temple-ink">
                    <i className="size-2 rounded-full bg-temple-gold" />
                    {booking.status === "Confirmed"
                      ? "Active & Confirmed"
                      : booking.status}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="temple-card p-4 sm:p-6">
            <SectionTitle icon={UserRound}>Devotee Details</SectionTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoTile icon={UserRound} label="Devotee Name">
                <Value>{booking.devotee}</Value>
                <p className="mt-1 text-xs font-semibold text-temple-gold-dark">
                  Verified Devotee
                </p>
              </InfoTile>
              <InfoTile icon={UsersRound} label="Sankalp / Gotra">
                <Value>{booking.gotra || "Kashyap Gotra"}</Value>
                <p className="mt-1 text-xs text-temple-brown">
                  Family Sankalp registered
                </p>
              </InfoTile>
              <InfoTile icon={Phone} label="Contact Number">
                <Value>{booking.phone || "+91 98765 43210"}</Value>
                <p className="mt-1 text-xs text-temple-brown">
                  SMS notification sent
                </p>
              </InfoTile>
              <InfoTile icon={Mail} label="Email Address">
                <Value>{booking.email || "devotee@example.com"}</Value>
                <p className="mt-1 text-xs text-temple-brown">
                  E-Pass delivered
                </p>
              </InfoTile>
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <section className="temple-card p-4 sm:p-6">
            <SectionTitle
              icon={Flame}
              trailing={
                <span className="rounded-lg bg-temple-cream px-3 py-1.5 text-xs font-semibold text-temple-gold-dark">
                  Special Seva
                </span>
              }
            >
              Puja Details
            </SectionTitle>
            <div className="rounded-xl bg-temple-gray p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-temple-gold-dark">
                Shiv Puja Category
              </p>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-temple-ink sm:text-xl">
                {booking.puja}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-temple-brown sm:text-sm">
                {booking.description ||
                  "Full Vedic recital with sacred offerings and traditional archana rituals."}
              </p>
            </div>
            <div className="mt-3 space-y-3">
              <InfoTile icon={MapPin} label="Puja Location">
                <Value>{booking.location || "Main Garbhagriha"}</Value>
              </InfoTile>
              <InfoTile icon={UsersRound} label="Assigned Pandit">
                <Value>{booking.pandit}</Value>
              </InfoTile>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#eeece7] p-4">
              <div>
                <p className="text-xs font-semibold text-temple-brown">
                  Booking Amount (Dakshina / Seva)
                </p>
                <p className="text-xs text-temple-gold-dark">
                  Paid via Online Trustee Portal
                </p>
              </div>
              <p className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
                ₹{(booking.amount || 2100).toLocaleString("en-IN")}
              </p>
            </div>
          </section>
          <section className="temple-card flex gap-3 p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-temple-gray text-temple-gold-dark">
              <ShieldCheck size={21} />
            </span>
            <div>
              <h3 className="text-xs font-semibold text-temple-ink sm:text-sm">
                Temple Protocol Adherence
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-temple-brown sm:text-sm">
                Devotees are requested to assemble 15 minutes before the Muhurat
                start time.
              </p>
            </div>
          </section>
        </div>
      </div>

      <footer className="temple-card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
        <p className="flex items-start gap-2 text-xs text-temple-brown">
          <Info size={17} className="mt-0.5 shrink-0" />
          Cancellations permitted up to 24 hours prior to ritual commencement.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {canCancel && (
            <button
              onClick={cancelBooking}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#c61b1b] hover:bg-[#fff1f0]"
            >
              <CircleX size={18} />
              Cancel Booking
            </button>
          )}
          <button
            onClick={() => navigate("/bookings")}
            className="inline-flex items-center gap-2 rounded-xl bg-temple-gray px-4 py-2.5 text-xs font-semibold text-temple-ink hover:bg-[#ecece9]"
          >
            <ArrowLeft size={18} />
            Back to Bookings
          </button>
        </div>
      </footer>
    </main>
  );
}
