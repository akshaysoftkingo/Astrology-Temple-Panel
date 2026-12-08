import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import TempleProfileSummary from "../components/TempleProfileSummary.jsx";
import TempleProfileSections from "../components/TempleProfileSections.jsx";

function ActionButtons({ onCancel }) {
  return (
    <div className="flex flex-wrap justify-end gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="rounded-xl bg-temple-white px-4 py-2 text-xs font-semibold text-temple-ink hover:bg-[#eaeae7]"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-temple-gold px-4 py-2 text-xs font-semibold text-temple-gold-dark shadow-sm hover:brightness-95"
      >
        <CheckCircle2 size={15} aria-hidden="true" /> Save Changes
      </button>
    </div>
  );
}

export default function EditTempleProfile({
  profile: savedProfile,
  setProfile: saveProfile,
}) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ ...savedProfile });

  function handleChange(event) {
    setProfile((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function handleDocumentChange(event) {
    const file = event.target.files?.[0];
    if (file) {
      setProfile((current) => ({
        ...current,
        registrationDocument: file.name,
      }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    saveProfile(profile);
    navigate("/temple-profile");
  }

  function cancel() {
    navigate("/temple-profile");
  }

  return (
    <main className="px-5 pb-8 pt-5 sm:px-7">
      <form onSubmit={handleSubmit}>
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-temple-ink sm:text-xl">
              Edit Temple Profile
            </h1>
            <p className="mt-1 text-[11px] text-temple-brown sm:text-xs">
              Update and manage your temple records, location, and
              administrative contact details.
            </p>
          </div>
          <div className="hidden sm:block">
            <ActionButtons onCancel={cancel} />
          </div>
        </header>

        <TempleProfileSummary profile={profile} />
        <TempleProfileSections
          profile={profile}
          editable
          onChange={handleChange}
          onDocumentChange={handleDocumentChange}
        />
        <div className="mt-5 flex justify-end sm:hidden">
          <ActionButtons onCancel={cancel} />
        </div>
      </form>
    </main>
  );
}
