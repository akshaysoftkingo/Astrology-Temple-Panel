import { useState } from "react";
import {
  Bell,
  CalendarDays,
  HandCoins,
  Landmark,
  Package,
  UserRound,
} from "lucide-react";

import DarshanCard from "./components/DarshanCard.jsx";
import EventsCard from "./components/EventsCard.jsx";
import Sidebar from "./components/Sidebar.jsx";
import TableCard from "./components/TableCard.jsx";

import {
  bookingColumns,
  bookings,
  orderColumns,
  orders,
} from "./data/dashboard.js";

const stats = [
  ["TOTAL BOOKINGS", "1,428", Landmark, "bg-temple-cream"],
  ["TOTAL ORDERS", "584", Package, "bg-temple-blue-soft"],
  ["TOTAL DONATIONS", "\u20B94,82,500", HandCoins, "bg-temple-cream"],
  ["PENDING BOOKINGS", "18", CalendarDays, "bg-temple-cream"],
];

function DashboardHeader() {
  return (
    <header className="flex h-[68px] items-center justify-between px-5 sm:px-7">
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

function DashboardIntro() {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="m-0 font-sans text-xl font-bold tracking-tight text-temple-ink sm:text-[22px]">
            Welcome to Your Temple Dashboard
          </h1>
          <span className="rounded bg-temple-cream px-2 py-1 text-[9px] font-medium">
            Mandir Admin
          </span>
        </div>
        <p className="mt-1 text-[10px] text-temple-slate">
          Manage your temple activities, sacred rituals, and devotee services
          from one unified suite.
        </p>
      </div>
      <div className="rounded-lg border border-temple-border-soft bg-temple-white px-3 py-2 text-[10px] text-temple-brown">
        <CalendarDays className="mr-1 inline-block align-[-2px]" size={12} />
        Today: <b>24 Oct 2026</b> <b className="px-1 text-temple-gold"></b>
        Kartik Shukla Dashami
      </div>
    </div>
  );
}

function StatsGrid() {
  return (
    <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map(([label, value, Icon, tone]) => (
        <div
          key={label}
          className="temple-card flex min-h-[78px] items-center justify-between px-4 py-3"
        >
          <div>
            <span className="block text-[9px] font-semibold text-temple-slate">
              {label}
            </span>
            <strong className="mt-1 block font-sans text-xl font-bold tracking-tight">
              {value}
            </strong>
          </div>
          <span
            className={`grid size-9 place-items-center rounded-lg ${tone} text-base`}
          >
            <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
          </span>
        </div>
      ))}
    </div>
  );
}

function DashboardContent() {
  return (
    <div className="px-5 pb-7 sm:px-7">
      <DashboardIntro />
      <StatsGrid />
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,1.72fr)_minmax(230px,.9fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <TableCard
            title="Recent Bookings"
            sub="Latest devotee puja rituals and sankalpa registrations"
            rows={bookings}
            columns={bookingColumns}
            kind="booking"
          />
          <TableCard
            title="Recent Orders"
            sub="Prasad dispatch, samagri kits, and holy offerings"
            rows={orders}
            columns={orderColumns}
            kind="order"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <EventsCard />
          <DarshanCard />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("Dashboard");

  return (
    <main className="min-h-screen w-full bg-temple-gray font-sans text-temple-ink">
      <div className="flex min-h-screen w-full overflow-hidden bg-temple-gray">
        <Sidebar active={active} onNavigate={setActive} />
        <div className="min-w-0 flex-1">
          <DashboardHeader />
          <DashboardContent />
        </div>
      </div>
    </main>
  );
}
