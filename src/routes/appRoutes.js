import DashboardContent from "../pages/DashboardContent.jsx";
import TempleProfile from "../pages/TempleProfile.jsx";
import EditTempleProfile from "../pages/EditTempleProfile.jsx";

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
  {
    name: "Edit Temple Profile",
    path: "/temple-profile/edit",
    component: EditTempleProfile,
  },
];
