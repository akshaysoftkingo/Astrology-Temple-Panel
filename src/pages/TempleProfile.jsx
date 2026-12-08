import { Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";
import TempleProfileSummary from "../components/TempleProfileSummary.jsx";
import TempleProfileSections from "../components/TempleProfileSections.jsx";

export default function TempleProfile({ profile }) {
  const navigate = useNavigate();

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
        <button
          onClick={() => navigate("/temple-profile/edit")}
          className="inline-flex items-center gap-2 rounded-xl bg-temple-gold px-4 py-2 text-xs font-semibold text-temple-gold-dark shadow-sm"
        >
          <Pencil size={15} /> Edit Profile
        </button>
      </div>

      <TempleProfileSummary profile={profile} />
      <TempleProfileSections profile={profile} />
    </main>
  );
}
