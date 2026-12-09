import { useLocation, useNavigate, useParams } from "react-router-dom";
import PujaDetails from "../components/PujaDetails.jsx";

export default function PujaDetailsPage({ pujas = [] }) {
  const { pujaId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const puja =
    pujas.find((item) => item.id === Number(pujaId)) || location.state?.puja;

  if (!puja) {
    return (
      <main className="px-5 pb-8 pt-5 sm:px-7">
        <h1 className="text-lg font-bold text-temple-ink">Puja not found</h1>
        <p className="mt-1 text-xs text-temple-brown">
          This puja may have been removed or is no longer available.
        </p>
        <button
          type="button"
          onClick={() => navigate("/puja")}
          className="mt-4 rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
        >
          Back to Puja List
        </button>
      </main>
    );
  }

  return (
    <PujaDetails
      puja={puja}
      onBack={() => navigate("/puja")}
      onEdit={() =>
        navigate(`/puja/${puja.id}/edit`, { state: { puja } })
      }
    />
  );
}
