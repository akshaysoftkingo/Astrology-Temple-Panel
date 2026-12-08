import {
  CalendarDays,
  CalendarHeart,
  ChartNoAxesCombined,
  CircleHelp,
  ClipboardList,
  Flame,
  Gift,
  HandHeart,
  Landmark,
  LayoutDashboard,
  Package,
  Video,
  Wallet,
} from "lucide-react";

const navItems = [
  ["Dashboard", LayoutDashboard],
  ["Temple Profile", Landmark],
  ["Puja", Flame],
  ["Live Darshan", Video],
  ["Live Puja", Video],
  ["Prasad", Gift],
  ["Donation", HandHeart],
  ["Events", CalendarDays],
  ["Festival Calendar", CalendarHeart],
  ["Bookings", ClipboardList],
  ["Order Management", Package],
  ["Settlement", Wallet],
  ["Analytics", ChartNoAxesCombined],
];

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex h-screen w-[220px] shrink-0 flex-col overflow-y-auto border-r border-temple-border-soft bg-temple-white px-3 py-5 text-temple-slate max-lg:w-[190px] max-md:w-[58px] max-md:px-1.5 max-md:py-3">
      <div className="mb-6 flex h-10 items-center gap-2.5 px-1.5 max-md:justify-center max-md:px-0">
        <div className="grid size-8 shrink-0 place-items-center rounded-full border border-temple-cream bg-temple-cream text-lg text-temple-gold-dark">
          <img
            src="/images/temple-logo.svg"
            alt="Logo"
            width={100}
            height={100}
          />
        </div>
        <div className="max-md:hidden">
          <strong className="block font-sans text-sm leading-4 text-temple-heading">
            AstroMul
          </strong>
          <span className="block text-[10px] text-temple-slate">
            Temple Panel
          </span>
        </div>
      </div>
      <nav className="flex flex-col gap-1" aria-label="Main navigation">
        {navItems.map(([name, Icon]) => (
          <button
            key={name}
            onClick={() => onNavigate(name)}
            title={name}
            aria-current={active === name ? "page" : undefined}
            className={`flex h-9 items-center gap-3 rounded-lg px-2.5 text-left text-[14px] transition-colors max-md:justify-center max-md:px-0 max-md:text-base ${active === name ? "bg-temple-gold text-temple-white shadow-sm" : "text-temple-slate hover:bg-temple-cream hover:text-temple-ink"}`}
          >
            <span className="grid w-4 shrink-0 place-items-center">
              <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="max-md:hidden">{name}</span>
          </button>
        ))}
      </nav>
      <button className="mt-auto rounded-xl border border-temple-border-soft bg-temple-gray p-2.5 text-left text-[11px] text-temple-ink max-md:grid max-md:place-items-center max-md:p-2">
        <span className="block font-semibold max-md:hidden">Need Support?</span>
        <span className="block text-temple-slate max-md:hidden">
          Trusted Helpdesk
        </span>
        <span className="hidden max-md:block">
          <CircleHelp size={16} />
        </span>
      </button>
    </aside>
  );
}
