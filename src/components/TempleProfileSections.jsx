import {
  BadgeCheck,
  Contact,
  Download,
  Eye,
  FileText,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Upload,
  UserRound,
} from "lucide-react";

const sectionDetails = {
  temple: {
    title: "Temple Details",
    subtitle: "Primary institutional identification and registration",
    icon: Landmark,
  },
  contact: {
    title: "Contact Details",
    subtitle: "Administrative focal points & verified channels",
    icon: Contact,
  },
  address: {
    title: "Address Details",
    subtitle: "Mandir complex physical location and pin specifications",
    icon: MapPin,
  },
};

function SectionHeading({ section }) {
  const { icon: Icon, title, subtitle } = sectionDetails[section];
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-temple-gray text-temple-gold-dark">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div>
        <h2 className="text-base font-semibold tracking-tight text-temple-ink">
          {title}
        </h2>
        <p className="text-xs text-temple-brown">{subtitle}</p>
      </div>
    </div>
  );
}

function ProfileField({
  label,
  name,
  profile,
  editable,
  onChange,
  icon: Icon,
  inputProps = {},
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-xs font-medium text-temple-brown">
        {label}
      </span>
      <span
        className={`flex min-h-11 items-center rounded-xl bg-temple-gray px-3.5 ${editable ? "focus-within:ring-2 focus-within:ring-temple-gold/60" : ""}`}
      >
        {Icon && (
          <Icon
            className="mr-3 shrink-0 text-temple-brown"
            size={19}
            aria-hidden="true"
          />
        )}
        {editable ? (
          <input
            className="min-w-0 w-full bg-transparent py-3 text-xs text-temple-ink outline-none"
            name={name}
            value={profile[name]}
            onChange={onChange}
            {...inputProps}
          />
        ) : (
          <span className="min-w-0 py-3 text-xs text-temple-ink">
            {name === "pin" ? (
              <span className="font-mono">{profile[name]}</span>
            ) : (
              profile[name]
            )}
          </span>
        )}
      </span>
    </label>
  );
}

function TempleDetails({ profile, editable, onChange, onDocumentChange }) {
  return (
    <section className="temple-card p-4 sm:p-5">
      <SectionHeading section="temple" />
      <div className="space-y-4">
        <ProfileField
          label="Temple Name"
          name="name"
          {...{ profile, editable, onChange }}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <ProfileField
            label="Temple Type"
            name="type"
            {...{ profile, editable, onChange }}
          />
          <ProfileField
            label="Presiding Deity"
            name="deity"
            {...{ profile, editable, onChange }}
          />
        </div>
        <div>
          <span className="mb-1.5 block text-xs font-medium text-temple-brown">
            Temple Registration Document
          </span>
          <div
            className={`flex flex-wrap items-center gap-3 rounded-xl bg-temple-gray p-3 ${editable ? "" : "gap-4"}`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-temple-gold-dark shadow-sm">
              <FileText size={23} />
            </span>
            <div className="min-w-0 flex-1">
              <p
                className={`truncate font-semibold text-temple-ink ${editable ? "text-sm" : "text-xs"}`}
              >
                {profile.registrationDocument}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-temple-brown">
                4.8 MB <span className="px-1">·</span>
                <BadgeCheck size={14} className="text-temple-gold-dark" />{" "}
                Verified
              </p>
            </div>
            {editable ? (
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-temple-ink shadow-sm hover:bg-[#fafaf8]">
                <Upload size={16} /> Replace Document
                <input
                  className="sr-only"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={onDocumentChange}
                />
              </label>
            ) : (
              <span className="flex gap-2">
                <button
                  type="button"
                  aria-label="Preview registration document"
                  className="grid size-10 place-items-center rounded-xl bg-temple-white shadow-sm"
                >
                  <Eye size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Download registration document"
                  className="grid size-10 place-items-center rounded-xl bg-temple-white shadow-sm"
                >
                  <Download size={18} />
                </button>
              </span>
            )}
          </div>
          {editable && (
            <p className="mt-1.5 text-xs text-temple-brown">
              Accepted formats: PDF, DOCX up to 10MB.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function ContactDetails({ profile, editable, onChange }) {
  return (
    <section className="temple-card p-4 sm:p-5">
      <SectionHeading section="contact" />
      <div className="space-y-4">
        <ProfileField
          label="Contact Person"
          name="contact"
          icon={UserRound}
          {...{ profile, editable, onChange }}
        />
        <ProfileField
          label="Phone Number"
          name="phone"
          icon={Phone}
          inputProps={{ type: "tel" }}
          {...{ profile, editable, onChange }}
        />
        <ProfileField
          label="Email Address"
          name="email"
          icon={Mail}
          inputProps={{ type: "email" }}
          {...{ profile, editable, onChange }}
        />
      </div>
    </section>
  );
}

function AddressDetails({ profile, editable, onChange }) {
  return (
    <section className="temple-card p-4 xl:col-span-2 sm:p-5">
      <SectionHeading section="address" />
      <div className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-temple-brown">
            Full Address
          </span>
          {editable ? (
            <textarea
              className="min-h-16 w-full resize-y rounded-xl bg-temple-gray px-3.5 py-3 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/60"
              name="address"
              value={profile.address}
              onChange={onChange}
              rows={2}
            />
          ) : (
            <span className="flex min-h-16 items-start rounded-xl bg-temple-gray px-4 py-3 text-xs text-temple-ink">
              {profile.address}
            </span>
          )}
        </label>
        <div className="grid gap-4 sm:grid-cols-3">
          <ProfileField
            label="City"
            name="city"
            {...{ profile, editable, onChange }}
          />
          <ProfileField
            label="State"
            name="state"
            {...{ profile, editable, onChange }}
          />
          <ProfileField
            label="PIN Code"
            name="pin"
            {...{ profile, editable, onChange }}
            inputProps={editable ? { inputMode: "numeric", maxLength: 6 } : {}}
          />
        </div>
      </div>
    </section>
  );
}

export default function TempleProfileSections({
  profile,
  editable = false,
  onChange,
  onDocumentChange,
}) {
  return (
    <div className="grid items-stretch gap-4 xl:grid-cols-[1.2fr_.9fr]">
      <TempleDetails {...{ profile, editable, onChange, onDocumentChange }} />
      <ContactDetails {...{ profile, editable, onChange }} />
      <AddressDetails {...{ profile, editable, onChange }} />
    </div>
  );
}
