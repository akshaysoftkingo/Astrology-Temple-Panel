import DashboardContent from "../pages/DashboardContent.jsx";
import TempleProfile from "../pages/TempleProfile.jsx";

export const appRoutes = [
  {
    name: "Dashboard",
    path: "/",
    component: DashboardContent,
  },
  {
    name: "Temple Profile",
    path: "/temple-profile",
    component: TempleProfile,
  },
];
