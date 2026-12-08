import { BadgeCheck, Clock3, MapPin } from "lucide-react";

export default function TempleProfileSummary({ profile }) {
  const name = profile?.name || "Shri Siddhivinayak Ganapati Mandir";
  const location = profile
    ? [profile.city, profile.state].filter(Boolean).join(", ")
    : "Dadar, Mumbai";
  return (
    <section className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl bg-gradient-to-r from-white via-white to-[#fff7e9] p-5 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] sm:p-4">
      <div className="relative shrink-0">
        <img
          src="/images/temple.svg"
          alt="Shri Siddhivinayak Temple"
          className="size-28 rounded-2xl object-cover shadow-md"
        />
        <span className="absolute -bottom-2 -right-2 grid size-8 place-items-center rounded-full bg-temple-white shadow-md">
          <span className="relative grid size-8 place-items-center text-temple-gold-dark">
            <BadgeCheck size={24} fill="currentColor" color="white" />
          </span>
        </span>
      </div>
      <div className="min-w-[260px] flex-1">
        <span className="inline-flex rounded-full bg-temple-gray px-3 py-1 text-xs font-semibold tracking-wide text-temple-brown">
          Mandir Public Trust
        </span>
        <h2 className="mt-2 text-base font-bold leading-tight tracking-tight text-temple-ink sm:text-lg">
          {name}
        </h2>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-temple-brown">
          <MapPin size={15} className="text-temple-gold-dark" />
          {profile?.address || "Prabhadevi"}, {location} - Established c. 1801
          CE
        </p>
      </div>
      <div className="flex flex-wrap gap-6 border-t border-temple-border-soft pt-5 sm:ml-auto sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
            Garbhagriha Status
          </p>
          <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-temple-ink">
            <span className="size-2.5 rounded-full bg-temple-gold" /> Open for
            Darshan
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
            Next Aarti
          </p>
          <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-temple-ink">
            <Clock3 size={16} className="text-temple-gold-dark" /> 12:30 PM
            (Madhyahna)
          </p>
        </div>
      </div>
    </section>
  );
}
