import { Clock3, ExternalLink, Megaphone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { events } from "../data/dashboard.js";
import SectionTitle from "./SectionTitle.jsx";

export default function EventsCard() {
  const navigate = useNavigate();

  return (
    <section className="temple-card p-4">
      <SectionTitle
        icon={Megaphone}
        title="Upcoming Events"
        sub="Festivals and sacred ceremonies"
        action={
          <button
            onClick={() => navigate("/festival-calendar")}
            className="shrink-0 text-xs text-temple-ink cursor-pointer"
          >
            Calendar View <ExternalLink className="inline-block" size={15} />
          </button>
        }
      />
      <div className="mt-2 space-y-1">
        {events.map(({ month, date, name, time, featured }) => (
          <div key={name} className="flex min-h-[51px] items-center gap-3">
            <div
              className={`flex size-9 shrink-0 flex-col items-center justify-center rounded-[10px] ${featured ? "bg-temple-gold text-temple-white" : "bg-temple-gray text-temple-brown"}`}
            >
              <span className="text-[10px] font-bold">{month}</span>
              <strong className="text-xs leading-3">{date}</strong>
            </div>
            <div className="min-w-0">
              <p className="m-0 text-xs font-semibold leading-[1.35] text-temple-ink">
                {name}
              </p>
              <span className="flex items-center gap-1 text-[11px] text-temple-slate">
                <Clock3 size={10} />
                {time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
