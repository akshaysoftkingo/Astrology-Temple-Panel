import DashboardContent from "../pages/DashboardContent.jsx";
import TempleProfile from "../pages/TempleProfile.jsx";
import EditTempleProfile from "../pages/EditTempleProfile.jsx";
import PujaManagement from "../pages/PujaManagement.jsx";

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
    name: "Puja",
    path: "/puja",
    component: PujaManagement,
  },
  {
    name: "Edit Temple Profile",
    path: "/temple-profile/edit",
    component: EditTempleProfile,
  },
];
