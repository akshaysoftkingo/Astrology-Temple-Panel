import {
  BadgeCheck,
  Clock3,
  Download,
  Eye,
  FileText,
  Landmark,
  Mail,
  MapPin,
  Pencil,
  Phone,
  UserRound,
} from "lucide-react";

function SectionHeading({ icon: Icon, children }) {
  return (
    <h2 className="mb-4 flex items-center gap-2.5 text-base font-semibold tracking-tight text-temple-ink">
      <span className="grid size-9 place-items-center rounded-xl bg-temple-gray text-temple-gold-dark">
        <Icon size={18} aria-hidden="true" />
      </span>
      {children}
    </h2>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <div className={className}>
      <p className="mb-1.5 text-xs font-medium text-temple-brown">{label}</p>
      <div className="flex min-h-[44px] items-center rounded-xl bg-temple-gray px-4 py-3 text-xs text-temple-ink">
        {children}
      </div>
    </div>
  );
}

function TempleDetailsCard() {
  return (
    <section className="temple-card p-4 sm:p-5">
      <SectionHeading icon={Landmark}>Temple Details</SectionHeading>
      <div className="space-y-4">
        <Field label="Temple Name">Shri Siddhivinayak Ganapati Temple</Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Temple Type">Hindu Mandir / Trust</Field>
          <Field label="Presiding Deity">Shri Ganesha (Chaturbhuja)</Field>
        </div>
        <Field label="Temple Registration Document">
          <div className="flex w-full flex-wrap items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-[#ffe2df] text-[#a80000]">
              <FileText size={27} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2 font-medium">
                Registration_Certificate_TrustDeed.pdf
                <span className="inline-flex items-center gap-1 rounded-full bg-temple-white px-3 py-1 text-xs font-semibold text-temple-gold-dark">
                  <BadgeCheck size={16} /> Verified
                </span>
              </span>
              <span className="mt-1 block text-xs text-temple-brown">
                Size: 4.8 MB · Uploaded on 12 Jan 2024
              </span>
            </span>
            <span className="flex gap-2">
              <button
                aria-label="Preview registration document"
                className="grid size-12 place-items-center rounded-xl bg-temple-white shadow-sm"
              >
                <Eye size={21} />
              </button>
              <button
                aria-label="Download registration document"
                className="grid size-12 place-items-center rounded-xl bg-temple-white shadow-sm"
              >
                <Download size={21} />
              </button>
            </span>
          </div>
        </Field>
      </div>
    </section>
  );
}

function ContactDetailsCard() {
  return (
    <section className="temple-card p-4 sm:p-5">
      <SectionHeading icon={UserRound}>Contact Details</SectionHeading>
      <div className="space-y-4">
        <Field label="Contact Person">
          <UserRound className="mr-3 shrink-0 text-temple-slate" size={22} />
          Shri Sadashiv R. Joshi (Trustee Secretary)
        </Field>
        <Field label="Phone Number">
          <Phone className="mr-3 shrink-0 text-temple-slate" size={22} />
          <span className="font-mono">+91 98200 12345</span>
          <span className="ml-auto rounded-lg bg-[#eeedea] px-3 py-1 text-xs font-semibold text-temple-brown">
            Primary Line
          </span>
        </Field>
        <Field label="Email Address">
          <Mail className="mr-3 shrink-0 text-temple-slate" size={22} />
          <span className="min-w-0 break-all">
            trustee.office@siddhivinayak.org
          </span>
          <span className="ml-auto rounded-lg bg-[#eeedea] px-3 py-1 text-xs font-semibold text-temple-brown">
            Official
          </span>
        </Field>
      </div>
    </section>
  );
}

function AddressCard() {
  return (
    <section className="temple-card p-4 sm:p-5">
      <SectionHeading icon={MapPin}>Address Details</SectionHeading>
      <div className="space-y-4">
        <Field label="Full Address">SK Bole Marg, Prabhadevi, Dadar West</Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="City">Mumbai</Field>
          <Field label="State">Maharashtra</Field>
          <Field label="PIN Code">
            <span className="font-mono">400028</span>
          </Field>
        </div>
      </div>
    </section>
  );
}

export default function TempleProfile() {
  return (
    <main className="px-5 pb-8 pt-5 sm:px-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-temple-ink sm:text-xl">
            Temple Profile
          </h1>
          <p className="mt-1 text-[11px] text-temple-brown sm:text-xs">
            View and manage your temple details, legal charters, and official
            correspondence records.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-temple-gold px-4 py-2 text-xs font-semibold text-temple-gold-dark shadow-sm">
          <Pencil size={15} /> Edit Profile
        </button>
      </div>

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
            Shri Siddhivinayak Ganapati Mandir
          </h2>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-temple-brown">
            <MapPin size={15} className="text-temple-gold-dark" />
            Prabhadevi, Dadar, Mumbai <span aria-hidden="true">•</span>{" "}
            Established c. 1801 CE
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

      <div className="grid items-start gap-4 xl:grid-cols-[1.2fr_.9fr]">
        <div className="space-y-4">
          <TempleDetailsCard />
          <AddressCard />
        </div>
        <ContactDetailsCard />
      </div>
    </main>
  );
}
