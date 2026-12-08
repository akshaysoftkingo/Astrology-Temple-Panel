import {
  ArrowLeft,
  BookOpenText,
  Check,
  Clock3,
  Images,
  MapPin,
  Pencil,
  Package,
  CircleExclamationPoint,
} from "lucide-react";

import PrimaryActionButton from "./PrimaryActionButton.jsx";

const sampleSamagri = [
  "Ganesh Idol (Pooja Vigraha)",
  "Fresh Flowers & Garlands",
  "Coconut (Shriphal)",
  "Seasonal Fruits",
  "Modak & Sweet Prasad",
  "Diya & Pure Desi Ghee",
  "Incense Sticks (Agarbatti) & Dhoop",
  "Sacred Kalash & Ganga Jal",
  "Puja Thali, Roli & Akshat",
  "Camphor (Karpur) for Aarti",
];

const samplePhotos = [
  [
    "Main Shrine Deity",
    "Lord Ganesh idol decorated in yellow marigolds & kumkum",
    "/images/puja-1.svg",
  ],
  [
    "Aarti Thali & Deepam",
    "Brass Aarti thali with camphor flame and sacred samagri",
    "/images/puja-2.svg",
  ],
  [
    "Altar Arrangements",
    "Garbhagriha entrance mandap with sacred brass bells",
    "/images/puja-3.svg",
  ],
];

function DetailValue({ label, children }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-temple-brown">
        {label}
      </p>
      <div className="mt-1.5 text-sm font-semibold text-temple-ink">
        {children}
      </div>
    </div>
  );
}

function SectionHeader({ icon: Icon = BookOpenText, title, subtitle }) {
  return (
    <div className="mb-5 flex items-center gap-3 border-b border-temple-border-soft pb-4">
      <span className="grid size-9 place-items-center rounded-xl bg-temple-gray text-temple-gold-dark">
        <Icon size={18} />
      </span>
      <div>
        <h2 className="text-base font-semibold text-temple-ink">{title}</h2>
        <p className="text-xs text-temple-brown">{subtitle}</p>
      </div>
    </div>
  );
}

export default function PujaDetails({ puja, onBack, onEdit }) {
  const longDescription =
    puja.longDescription ||
    `${puja.name} is performed with traditional Vedic rituals and prayers. ${puja.description}.`;

  return (
    <main className="px-5 pb-8 pt-5 sm:px-7">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-temple-brown hover:text-temple-ink"
      >
        <ArrowLeft size={18} /> Back to Puja List
      </button>

      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
            Puja Details
          </h1>
          <p className="mt-1 max-w-2xl text-xs text-temple-brown sm:text-sm">
            View detailed service configuration, required samagri items, and
            photo gallery for this temple ritual.
          </p>
        </div>
        <PrimaryActionButton icon={Pencil} onClick={onEdit}>
          Edit Puja
        </PrimaryActionButton>
      </header>

      <section className="temple-card mb-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-5 border-b border-temple-border-soft pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-bold tracking-tight text-temple-ink sm:text-3xl">
                {puja.name}
              </h2>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${puja.active ? "bg-temple-green-soft text-temple-green" : "bg-temple-gray text-temple-brown"}`}
              >
                <span
                  className={`size-2 rounded-full ${puja.active ? "bg-temple-green" : "bg-temple-brown"}`}
                />
                {puja.active ? "Active" : "Inactive"}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-temple-brown">
              <span className="inline-flex items-center gap-2 rounded-lg bg-temple-gray px-3 py-1.5">
                <BookOpenText size={16} className="text-temple-gold-dark" />
                Category: {puja.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="italic">{puja.description}</span>
            </div>
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-temple-brown">
              Service Price
            </p>
            <p className="mt-1 text-3xl font-bold text-temple-gold-dark">
              &#8377;{puja.price.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl bg-temple-gray p-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff8e5] text-[#b45309]">
              <BookOpenText size={20} />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
                Ritual Type
              </p>
              <p className="mt-1 text-sm font-semibold text-temple-ink">
                {puja.ritualType || "Vedic Puja & Aarti"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-temple-gray p-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff8e5] text-[#b45309]">
              <Clock3 size={20} />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
                Suggested Duration
              </p>
              <p className="mt-1 text-sm font-semibold text-temple-ink">
                {puja.duration || "45 Mins"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-temple-gray p-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff8e5] text-[#b45309]">
              <MapPin size={20} />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
                Location
              </p>
              <p className="mt-1 text-sm font-semibold text-temple-ink">
                {puja.location || "Garbhagriha / Temple Mandap"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="temple-card mb-5 p-5 sm:p-6">
        <SectionHeader
          title="Puja Information"
          subtitle="Core setup details and configuration for devotee bookings and ritual schedule."
        />
        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          <DetailValue label="Puja Name">{puja.name}</DetailValue>
          <DetailValue label="Puja Category">{puja.category}</DetailValue>
          <DetailValue label="Temple Service Fee">
            &#8377;{puja.price.toLocaleString("en-IN")} per devotee / family
            sankalp
          </DetailValue>
          <DetailValue label="Current Status">
            <span className="inline-flex items-center gap-2">
              <span
                className={`size-2 rounded-full ${puja.active ? "bg-temple-green" : "bg-temple-brown"}`}
              />
              {puja.active ? "Active (Available for booking)" : "Inactive"}
            </span>
          </DetailValue>
          <DetailValue label="Location">
            {puja.detailLocation || "Main Garbhagriha"}
          </DetailValue>
        </div>
        <div className="mt-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-temple-brown">
            Puja Description
          </p>
          <p className="mt-2 rounded-xl bg-temple-gray p-4 text-sm leading-6 text-temple-brown">
            {longDescription}
          </p>
        </div>
      </section>

      <section className="temple-card mb-5 p-5 sm:p-6">
        <SectionHeader
          icon={Package}
          title="Puja Samagri & Arrangements"
          subtitle="Sample samagri items and arrangements managed by the temple for this puja ritual."
        />
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {sampleSamagri.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-xl bg-temple-gray p-3 text-sm text-temple-ink"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#fff2c4] text-[#a34c0b]">
                <Check size={16} />
              </span>
              {item}
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-2 mt-4 rounded-xl border border-temple-cream bg-[#fffdf5] p-3 text-xs text-temple-brown">
          <CircleExclamationPoint size={15} />
          <strong>Note:</strong>Sample items provided as part of mandir seva
          arrangements. Devotees may bring additional offerings if desired.
        </p>
      </section>

      <section className="temple-card p-5 sm:p-6">
        <SectionHeader
          icon={Images}
          title="Puja Photos"
          subtitle="Temple ritual photos and sacred decor references."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {samplePhotos.map(([title, caption, image], index) => (
            <figure
              key={title}
              className="overflow-hidden rounded-xl border border-temple-border-soft"
            >
              <div
                className={`relative h-56 overflow-hidden sm:h-64 ${index === 1 ? "bg-[#482615]" : index === 2 ? "bg-[#18263b]" : "bg-[#70451e]"}`}
              >
                <img
                  src={image}
                  alt=""
                  className="h-full w-full object-cover opacity-80"
                  height={20}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-sm font-semibold text-white">
                  {title}
                </figcaption>
              </div>
              <p className="p-3 text-xs leading-5 text-temple-brown font-medium">
                {caption}
              </p>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
