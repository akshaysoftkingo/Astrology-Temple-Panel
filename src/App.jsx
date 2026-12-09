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

export default function App() {
  const [profile, setProfile] = useState(TempleProfile);
  const [pujas, setPujas] = useState(initialPujas);
  const [liveSchedule, setLiveSchedule] = useState(initialLiveSchedule);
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
            element={<Component profile={profile} setProfile={setProfile} pujas={pujas} setPujas={setPujas} schedule={liveSchedule} setSchedule={setLiveSchedule} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}
