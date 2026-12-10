import { CalendarDays, ChevronRight, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DataTable from "./DataTable.jsx";
import SectionTitle from "./SectionTitle.jsx";

export default function TableCard({ title, sub, rows, columns, kind }) {
  const Icon = kind === "booking" ? CalendarDays : ShoppingBag;
  const navigate = useNavigate();

  const handleViewAll = () => {
    if (kind === "booking") {
      navigate("/bookings");
    } else if (kind === "order") {
      navigate("/orders");
    }
  };

  return (
    <section className="temple-card overflow-hidden">
      <SectionTitle
        icon={Icon}
        title={title}
        sub={sub}
        action={
          <button
            onClick={handleViewAll}
            className="shrink-0 cursor-pointer text-xs font-medium text-temple-ink"
          >
            View All{" "}
            <ChevronRight className="inline-block align-middle" size={15} />
          </button>
        }
      />
      <DataTable rows={rows} columns={columns} />
    </section>
  );
}
