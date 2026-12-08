export const bookings = [
  {
    id: "#BK-8291",
    puja: "Maha Rudrabhishek Puja",
    devotee: "Rajesh Sharma",
    date: "Today, 10:30 AM",
    status: "Confirmed",
  },
  {
    id: "#BK-8290",
    puja: "Special Ganesh Archana",
    devotee: "Pooja Verma",
    date: "Tomorrow, 08:00 AM",
    status: "Pending",
  },
  {
    id: "#BK-8288",
    puja: "Navagraha Shanti Puja",
    devotee: "Vikram Patel",
    date: "26 Oct 2023, 06:00 PM",
    status: "Confirmed",
  },
  {
    id: "#BK-8285",
    puja: "Satyanarayan Katha",
    devotee: "Ananya Iyer",
    date: "27 Oct 2023, 04:30 PM",
    status: "Completed",
  },
];

export const orders = [
  {
    id: "#ORD-4512",
    item: "Special Laddu Prasad Box (1kg)",
    date: "24 Oct 2023",
    status: "Dispatched",
  },
  {
    id: "#ORD-4510",
    item: "Panchamrit & Dry Fruit Prasad",
    date: "24 Oct 2023",
    status: "Processing",
  },
  {
    id: "#ORD-4508",
    item: "Temple Silver Coin & Prasad",
    date: "23 Oct 2023",
    status: "Delivered",
  },
  {
    id: "#ORD-4505",
    item: "Special Mahaprasad Kit",
    date: "22 Oct 2023",
    status: "Delivered",
  },
];

export const events = [
  {
    month: "OCT",
    date: "28",
    name: "Kartik Purnima Deepotsav & Maha Aarti",
    time: "28 Oct · 06:30 PM",
    featured: true,
  },
  {
    month: "NOV",
    date: "01",
    name: "Monthly Sankashti Chaturthi Special Puja",
    time: "01 Nov · 09:00 AM",
  },
  {
    month: "NOV",
    date: "05",
    name: "Dev Uthani Ekadashi Celebrations",
    time: "05 Nov · Full Day",
  },
  {
    month: "SUN",
    date: "Wk",
    name: "Weekly Archana & Veda Parayanam",
    time: "Every Sunday · 07:00 AM",
  },
];

export const bookingColumns = [
  { key: "id", label: "Booking ID" },
  { key: "puja", label: "Puja Name" },
  { key: "devotee", label: "Devotee Name" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status" },
];

export const orderColumns = [
  { key: "id", label: "Order ID" },
  { key: "item", label: "Prasad Item" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status" },
];
