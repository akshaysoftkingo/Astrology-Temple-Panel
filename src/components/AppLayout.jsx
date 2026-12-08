import DashboardHeader from "./DashboardHeader.jsx";
import Sidebar from "./Sidebar.jsx";

export default function AppLayout({ active, onNavigate, children }) {
  return (
    <main className="h-screen w-full overflow-hidden bg-temple-content font-sans text-temple-ink">
      <div className="flex h-screen w-full overflow-hidden bg-temple-content">
        <Sidebar active={active} onNavigate={onNavigate} />
        <div className="ml-[220px] flex h-screen min-w-0 flex-1 flex-col max-lg:ml-[190px] max-md:ml-[58px]">
          <DashboardHeader />
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        </div>
      </div>
    </main>
  );
}
