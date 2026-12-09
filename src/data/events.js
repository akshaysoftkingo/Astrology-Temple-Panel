const featuredEvents = [
  {
    name: "Ganesh Chaturthi Celebration",
    date: "2026-09-07",
    time: "06:00",
    location: "Main Mandir Hall",
    status: "Upcoming",
  },
  {
    name: "Kartik Purnima Deepotsav",
    date: "2026-11-15",
    time: "17:30",
    location: "Temple Ghat & Courtyard",
    status: "Upcoming",
  },
  {
    name: "Diwali Mahapuja & Deepotsav",
    date: "2026-11-01",
    time: "19:00",
    location: "Main Garbhagriha",
    status: "Completed",
  },
  {
    name: "Maha Shivratri Jagran",
    date: "2026-02-26",
    time: "21:00",
    location: "Shiva Shrine",
    status: "Completed",
  },
  {
    name: "Ram Navami Celebration",
    date: "2026-04-17",
    time: "11:00",
    location: "Main Mandir Hall",
    status: "Completed",
  },
  {
    name: "Janmashtami Midnight Celebration",
    date: "2026-08-26",
    time: "23:30",
    location: "Sabha Mandap",
    status: "Completed",
  },
  {
    name: "Hanuman Jayanti Mahotsav",
    date: "2026-04-16",
    time: "08:00",
    location: "Hanuman Shrine",
    status: "Completed",
  },
];

const moreNames = [
  "Navratri Ghatasthapana",
  "Sharad Purnima Bhajan Sandhya",
  "Tulsi Vivah Utsav",
  "Dhanteras Lakshmi Puja",
  "Makar Sankranti Annadanam",
  "Vasant Panchami Celebration",
  "Guru Purnima Mahotsav",
  "Nag Panchami Puja",
  "Akshaya Tritiya Seva",
  "Rath Yatra Utsav",
  "Somvar Rudrabhishek",
  "Satyanarayan Katha",
  "Pradosh Vrat Puja",
  "Ganga Aarti Mahotsav",
  "Sankashti Chaturthi",
  "Amavasya Deep Daan",
  "Temple Anniversary Utsav",
];

export const initialEvents = [
  ...featuredEvents.map((event, index) => ({
    ...event,
    id: index + 1,
    description: `${event.name} at the temple.`,
  })),
  ...moreNames.map((name, index) => ({
    id: index + 8,
    name,
    description: `${name} and devotional offerings for temple visitors.`,
    date: `2026-${String((index % 12) + 1).padStart(2, "0")}-${String((index % 26) + 1).padStart(2, "0")}`,
    time: index % 2 ? "17:00" : "08:00",
    location: [
      "Main Mandir Hall",
      "Temple Courtyard",
      "Main Garbhagriha",
      "Sabha Mandap",
    ][index % 4],
    status: index < 4 ? "Upcoming" : "Completed",
  })),
];

export function formatEventDate(value) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatEventTime(value) {
  const [hour, minute] = value.split(":").map(Number);
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}
