import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";

import AppLayout from "./components/AppLayout.jsx";
import { appRoutes } from "./routes/appRoutes.js";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const active =
    appRoutes.find((route) => route.path === location.pathname)?.name ||
    "Dashboard";

  function handleNavigation(name) {
    const selectedRoute = appRoutes.find((route) => route.name === name);
    if (selectedRoute) navigate(selectedRoute.path);
  }

  return (
    <AppLayout active={active} onNavigate={handleNavigation}>
      <Routes>
        {appRoutes.map(({ name, path, component: Component }) => (
          <Route key={name} path={path} element={<Component />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}
