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
import EditPrasadPage from "../pages/EditPrasadPage.jsx";
import DonationManagement from "../pages/DonationManagement.jsx";
import AddDonationPage from "../pages/AddDonationPage.jsx";
import ViewDonationPage from "../pages/ViewDonationPage.jsx";
import EditDonationPage from "../pages/EditDonationPage.jsx";
import EventManagement from "../pages/EventManagement.jsx";
import AddEventPage from "../pages/AddEventPage.jsx";
import ViewEventPage from "../pages/ViewEventPage.jsx";
import EditEventPage from "../pages/EditEventPage.jsx";
import FestivalCalendarPage from "../pages/FestivalCalendarPage.jsx";
import BookingManagement from "../pages/BookingManagement.jsx";
import BookingDetailsPage from "../pages/BookingDetailsPage.jsx";
import OrderManagement from "../pages/OrderManagement.jsx";
import OrderDetailsPage from "../pages/OrderDetailsPage.jsx";
import SettlementManagement from "../pages/SettlementManagement.jsx";
import SettlementDetailsPage from "../pages/SettlementDetailsPage.jsx";
import AnalyticsPage from "../pages/AnalyticsPage.jsx";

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
    name: "Add Donation",
    path: "/donation/new",
    component: AddDonationPage,
  },
  {
    name: "View Donation",
    path: "/donation/:donationId",
    component: ViewDonationPage,
  },
  {
    name: "Edit Donation",
    path: "/donation/:donationId/edit",
    component: EditDonationPage,
  },
  {
    name: "Events",
    path: "/events",
    component: EventManagement,
  },
  {
    name: "Festival Calendar",
    path: "/festival-calendar",
    component: FestivalCalendarPage,
  },
  {
    name: "Bookings",
    path: "/bookings",
    component: BookingManagement,
  },
  {
    name: "Booking Details",
    path: "/bookings/:bookingId",
    component: BookingDetailsPage,
  },
  {
    name: "Order Management",
    path: "/orders",
    component: OrderManagement,
  },
  {
    name: "Order Details",
    path: "/orders/:orderId",
    component: OrderDetailsPage,
  },
  {
    name: "Settlement",
    path: "/settlements",
    component: SettlementManagement,
  },
  {
    name: "Analytics",
    path: "/analytics",
    component: AnalyticsPage,
  },
  {
    name: "Settlement Details",
    path: "/settlements/:settlementId",
    component: SettlementDetailsPage,
  },
  {
    name: "Add Event",
    path: "/events/new",
    component: AddEventPage,
  },
  {
    name: "View Event",
    path: "/events/:eventId",
    component: ViewEventPage,
  },
  {
    name: "Edit Event",
    path: "/events/:eventId/edit",
    component: EditEventPage,
  },
  {
    name: "Add Prasad",
    path: "/prasad/new",
    component: AddPrasadPage,
  },
  {
    name: "Edit Prasad",
    path: "/prasad/:prasadId/edit",
    component: EditPrasadPage,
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
