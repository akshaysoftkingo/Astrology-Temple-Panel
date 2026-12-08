import { Bell, Landmark, UserRound } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-temple-border-soft bg-temple-white px-5 sm:px-7">
      <div className="flex items-center gap-2 text-[11px] font-medium">
        <Landmark size={15} className="text-temple-gold" />
        Shri Siddhivinayak Temple Trust
      </div>
      <div className="flex items-center gap-4">
        <button
          aria-label="Notifications"
          className="relative grid size-8 place-items-center rounded-lg bg-temple-white text-lg"
        >
          <Bell size={16} strokeWidth={1.8} />
          <i className="absolute -right-1 -top-1 grid size-3 place-items-center rounded-full bg-temple-gold text-[8px] not-italic text-temple-white">
            3
          </i>
        </button>
        <button className="flex items-center gap-2 text-[11px]">
          <span className="grid size-7 place-items-center rounded-full bg-temple-gold-dark text-temple-white">
            <UserRound size={14} />
          </span>
          <b>Profile</b>
        </button>
      </div>
    </header>
  );
}
