import DashboardContent from "../pages/DashboardContent.jsx";
import TempleProfile from "../pages/TempleProfile.jsx";
import EditTempleProfile from "../pages/EditTempleProfile.jsx";
import PujaManagement from "../pages/PujaManagement.jsx";
import PujaDetailsPage from "../pages/PujaDetailsPage.jsx";
import EditPuja from "../pages/EditPuja.jsx";
import AddPuja from "../pages/AddPuja.jsx";
import LiveDarshanPujaPage from "../pages/LiveDarshanPujaPage.jsx";
import ScheduleLivePujaPage from "../pages/ScheduleLivePujaPage.jsx";
import CustomizeLiveStreamPage from "../pages/CustomizeLiveStreamPage.jsx";
import PrasadManagement from "../pages/PrasadManagement.jsx";
import AddPrasadPage from "../pages/AddPrasadPage.jsx";
import DonationManagement from "../pages/DonationManagement.jsx";
import EventManagement from "../pages/EventManagement.jsx";
import AddEventPage from "../pages/AddEventPage.jsx";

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
    name: "Prasad",
    path: "/prasad",
    component: PrasadManagement,
  },
  {
    name: "Donation",
    path: "/donation",
    component: DonationManagement,
  },
  {
    name: "Events",
    path: "/events",
    component: EventManagement,
  },
  {
    name: "Add Event",
    path: "/events/new",
    component: AddEventPage,
  },
  {
    name: "Add Prasad",
    path: "/prasad/new",
    component: AddPrasadPage,
  },
  {
    name: "Add Puja",
    path: "/puja/new",
    component: AddPuja,
  },
  {
    name: "Live Darshan & Puja",
    path: "/live-darshan-puja",
    component: LiveDarshanPujaPage,
  },
  {
    name: "Schedule Live Puja",
    path: "/live-darshan-puja/schedule",
    component: ScheduleLivePujaPage,
  },
  {
    name: "Customize Live Stream",
    path: "/live-darshan-puja/start",
    component: CustomizeLiveStreamPage,
  },
  {
    name: "Puja Details",
    path: "/puja/:pujaId",
    component: PujaDetailsPage,
  },
  {
    name: "Edit Puja",
    path: "/puja/:pujaId/edit",
    component: EditPuja,
  },
  {
    name: "Edit Temple Profile",
    path: "/temple-profile/edit",
    component: EditTempleProfile,
  },
];
