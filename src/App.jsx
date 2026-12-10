import { useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";

import AppLayout from "./components/AppLayout.jsx";
import { appRoutes } from "./routes/appRoutes.js";
import { TempleProfile } from "./data/templeProfile.js";
import { initialPujas } from "./pages/PujaManagement.jsx";
import { initialLiveSchedule } from "./pages/LiveDarshanPujaPage.jsx";
import { initialLiveStream } from "./data/liveStream.js";
import { initialPrasadItems } from "./data/prasad.js";
import { initialDonations } from "./data/donations.js";
import { initialEvents } from "./data/events.js";
import { initialBookings } from "./data/bookings.js";
import { initialOrders } from "./data/orders.js";
import { initialSettlements } from "./data/settlements.js";

export default function App() {
  const [profile, setProfile] = useState(TempleProfile);
  const [pujas, setPujas] = useState(initialPujas);
  const [liveSchedule, setLiveSchedule] = useState(initialLiveSchedule);
  const [liveStream, setLiveStream] = useState(initialLiveStream);
  const [darshanLive, setDarshanLive] = useState(true);
  const [prasadItems, setPrasadItems] = useState(initialPrasadItems);
  const [donations, setDonations] = useState(initialDonations);
  const [events, setEvents] = useState(initialEvents);
  const [bookings, setBookings] = useState(initialBookings);
  const [orders, setOrders] = useState(initialOrders);
  const [settlements] = useState(initialSettlements);
  const location = useLocation();
  const navigate = useNavigate();
  const currentRoute = appRoutes.find(
    (route) => route.path === location.pathname,
  );
  const active =
    currentRoute?.name === "Edit Temple Profile"
      ? "Temple Profile"
      : currentRoute?.name === "Schedule Live Puja"
        ? "Live Darshan & Puja"
        : currentRoute?.name === "Customize Live Stream"
          ? "Live Darshan & Puja"
          : currentRoute?.name === "Add Prasad"
            ? "Prasad"
            : location.pathname.startsWith("/prasad/")
              ? "Prasad"
              : currentRoute?.name === "Add Event"
                ? "Events"
                : location.pathname.startsWith("/events/")
                  ? "Events"
                  : location.pathname.startsWith("/donation/")
                    ? "Donation"
                    : location.pathname.startsWith("/bookings/")
                ? "Bookings"
                : location.pathname.startsWith("/orders")
                  ? "Order Management"
                  : location.pathname.startsWith("/settlements")
                    ? "Settlement"
                    : location.pathname.startsWith("/puja/")
                      ? "Puja"
                      : currentRoute?.name || "Dashboard";

  function handleNavigation(name) {
    const selectedRoute = appRoutes.find((route) => route.name === name);
    if (selectedRoute) navigate(selectedRoute.path);
  }

  return (
    <AppLayout active={active} onNavigate={handleNavigation}>
      <Routes>
        {appRoutes.map(({ name, path, component: Component }) => (
          <Route
            key={name}
            path={path}
            element={
              <Component
                profile={profile}
                setProfile={setProfile}
                pujas={pujas}
                setPujas={setPujas}
                schedule={liveSchedule}
                setSchedule={setLiveSchedule}
                stream={liveStream}
                setStream={setLiveStream}
                darshanLive={darshanLive}
                setDarshanLive={setDarshanLive}
                prasadItems={prasadItems}
                setPrasadItems={setPrasadItems}
                donations={donations}
                setDonations={setDonations}
                events={events}
                setEvents={setEvents}
                bookings={bookings}
                setBookings={setBookings}
                orders={orders}
                setOrders={setOrders}
                settlements={settlements}
              />
            }
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}
