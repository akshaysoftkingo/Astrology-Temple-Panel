import { useMemo, useState } from "react";
import {
  CalendarDays,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Landmark,
  Search,
  Sun,
  Sunrise,
  BookOpen,
} from "lucide-react";

const festivalData = {
  "2026-11-01": [
    {
      name: "Diwali Mahapuja",
      shortName: "Diwali Mahapuja",
      type: "major",
      time: "07:00 PM",
      ritual: "Lakshmi-Ganesh Puja",
      location: "Main Garbhagriha",
      tithi: "Kartik Amavasya",
      description:
        "The festival of lights is celebrated with Lakshmi-Ganesh puja, sacred lamps, and prayers for prosperity and wellbeing.",
    },
  ],
  "2026-11-02": [
    {
      name: "Govardhan Puja",
      shortName: "Govardhan Puja",
      type: "vrat",
      time: "08:00 AM",
      ritual: "Annakut Darshan",
      location: "Main Mandir Hall",
      tithi: "Kartik Shukla Pratipada",
      description:
        "Devotees offer gratitude and prayers in remembrance of Lord Krishna lifting Govardhan Hill.",
    },
  ],
  "2026-11-03": [
    {
      name: "Bhai Dooj",
      shortName: "Bhai Dooj",
      type: "vrat",
      time: "10:00 AM",
      ritual: "Special Archana",
      location: "Main Mandir Hall",
      tithi: "Kartik Shukla Dwitiya",
      description:
        "A celebration of the bond between brothers and sisters, observed with family prayers and blessings.",
    },
  ],
  "2026-11-06": [
    {
      name: "Chhath Puja Sandhya",
      shortName: "Chhath Puja Sandhya",
      type: "major",
      time: "05:30 PM",
      ritual: "Sandhya Arghya",
      location: "Temple Ghat",
      tithi: "Kartik Shukla Shashthi",
      description:
        "Devotees offer arghya to the setting sun and pray for health, gratitude, and family wellbeing.",
    },
  ],
  "2026-11-07": [
    {
      name: "Chhath Usha Arghya",
      shortName: "Chhath Usha Arghya",
      type: "vrat",
      time: "06:00 AM",
      ritual: "Usha Arghya",
      location: "Temple Ghat",
      tithi: "Kartik Shukla Saptami",
      description:
        "The concluding Chhath offering welcomes the rising sun with prayers and devotional songs.",
    },
  ],
  "2026-11-14": [
    {
      name: "Vaikuntha Chaturdashi",
      shortName: "Vaikuntha Chaturdashi",
      type: "vrat",
      time: "06:30 PM",
      ritual: "Hari-Hara Puja",
      location: "Vishnu Shrine",
      tithi: "Kartik Shukla Chaturdashi",
      description:
        "A sacred observance honoring Lord Vishnu and Lord Shiva with evening worship.",
    },
  ],
  "2026-11-15": [
    {
      name: "Kartik Purnima Deepotsav",
      shortName: "Kartik Purnima",
      type: "major",
      time: "05:30 PM",
      ritual: "Maha Deepotsav & Ganga Aarti",
      location: "Temple Ghat & Main Courtyard",
      tithi: "Kartik Shukla Purnima • Dev Deepawali",
      description:
        "Grand celebration marking the victory of Lord Shiva over Tripurasura and Vishnu's Matsya avatar. 10,000 earthen diyas lit across temple premises with special evening aarti.",
    },
  ],
  "2026-11-20": [
    {
      name: "Dev Uthani Ekadashi",
      shortName: "Dev Uthani Ekadashi",
      type: "major",
      time: "Full Day",
      ritual: "Prabodhini Vrat",
      location: "Vishnu Shrine",
      tithi: "Kartik Shukla Ekadashi",
      description:
        "Lord Vishnu is ceremonially awakened from the four-month Chaturmas period with devotional worship.",
    },
  ],
  "2026-11-21": [
    {
      name: "Tulsi Vivah",
      shortName: "Tulsi Vivah",
      type: "vrat",
      time: "06:00 PM",
      ritual: "Tulsi Vivah Utsav",
      location: "Temple Courtyard",
      tithi: "Kartik Shukla Dwadashi",
      description:
        "The ceremonial marriage of Tulsi and Lord Vishnu is celebrated with devotional songs and offerings.",
    },
  ],
  "2026-11-24": [
    {
      name: "Regular Darshan",
      shortName: "Regular Darshan",
      type: "regular",
      time: "06:00 AM",
      ritual: "Daily Darshan",
      location: "Main Garbhagriha",
      tithi: "Kartik Shukla Trayodashi",
      description:
        "The temple is open for daily darshan and individual prayers.",
    },
  ],
  "2026-11-27": [
    {
      name: "Monthly Sankashti Chaturthi",
      shortName: "Sankashti Chaturthi",
      type: "vrat",
      time: "08:30 AM",
      ritual: "Ganapati Abhishek",
      location: "Ganesh Shrine",
      tithi: "Margashirsha Krishna Chaturthi",
      description:
        "Monthly prayers to Lord Ganesha seeking the removal of obstacles and blessings for the family.",
    },
  ],
  "2026-11-29": [
    {
      name: "Kalabhairav Jayanti",
      shortName: "Kalabhairav Jayanti",
      type: "major",
      time: "07:00 PM",
      ritual: "Kalabhairav Archana",
      location: "Shiva Shrine",
      tithi: "Margashirsha Krishna Ashtami",
      description:
        "Devotees honor Lord Kalabhairav with special evening archana and prayers.",
    },
  ],
};

const today = new Date(2026, 10, 24);

const monthLabel = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
});

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function StatTag({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-temple-gray p-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-temple-gold-dark">
        <Icon size={17} />
      </span>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
          {label}
        </p>
        <p className="mt-0.5 text-xs font-semibold text-temple-ink">{value}</p>
      </div>
    </div>
  );
}

function FestivalListItem({ dateKey: key, event, selected, onClick }) {
  const date = new Date(`${key}T12:00:00`);
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${selected ? "border border-[#d9c7af] bg-[#fff4df]" : "bg-temple-gray hover:bg-[#eeedea]"}`}
    >
      <span
        className={`flex size-12 shrink-0 flex-col items-center justify-center rounded-lg ${selected ? "bg-temple-gold-dark text-white" : "bg-white text-temple-ink"}`}
      >
        <strong className="text-base leading-none">{date.getDate()}</strong>
        <small className="mt-1 text-[9px] uppercase">
          {date.toLocaleDateString("en", { month: "short" })}
        </small>
      </span>
      <span className="min-w-0 flex-1">
        <strong className="block truncate text-xs font-semibold text-temple-ink">
          {event.name}
          {selected && (
            <i className="ml-1 inline-block size-1.5 rounded-full bg-temple-gold-dark align-middle" />
          )}
        </strong>
        <span className="mt-1 flex flex-wrap items-center gap-x-2 text-[10px] text-temple-brown">
          <span className="inline-flex items-center gap-1">
            <Clock3 size={11} />
            {event.time}
          </span>
          <span>•</span>
          <span className="truncate">{event.ritual}</span>
        </span>
      </span>
      {selected ? (
        <CalendarHeart size={16} className="shrink-0 text-temple-gold-dark" />
      ) : (
        <ChevronRight size={16} className="shrink-0 text-temple-brown" />
      )}
    </button>
  );
}

export default function FestivalCalendarPage() {
  const [month, setMonth] = useState(new Date(2026, 10, 1));
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 10, 15));
  const [search, setSearch] = useState("");
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const days = Array.from(
    { length: 42 },
    (_, index) =>
      new Date(month.getFullYear(), month.getMonth(), index - startOffset + 1),
  );
  const selectedKey = dateKey(selectedDate);
  const selectedEvents = festivalData[selectedKey] || [];
  const selectedFestival = selectedEvents[0];
  const searchedEvents = useMemo(
    () =>
      Object.entries(festivalData)
        .flatMap(([key, events]) => events.map((event) => ({ key, event })))
        .filter(({ event }) =>
          event.name.toLowerCase().includes(search.trim().toLowerCase()),
        ),
    [search],
  );
  const upcomingEvents = searchedEvents.filter(({ key }) =>
    ["2026-11-01", "2026-11-15", "2026-11-20", "2026-11-27"].includes(key),
  );

  function changeMonth(offset) {
    const next = new Date(month.getFullYear(), month.getMonth() + offset, 1);
    setMonth(next);
    setSelectedDate(new Date(next.getFullYear(), next.getMonth(), 1));
  }
  function goToday() {
    setMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(today);
  }
  function selectFestival(key) {
    const date = new Date(`${key}T12:00:00`);
    setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    setSelectedDate(date);
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-temple-brown">
            <span className="grid size-8 place-items-center rounded-lg bg-temple-gold text-temple-gold-dark">
              <CalendarDays size={17} />
            </span>
            Sacred Almanac • Panchangam
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-temple-ink sm:text-3xl">
            Festival Calendar
          </h1>
          <p className="mt-1 text-sm text-temple-brown">
            View upcoming festivals, auspicious tithis, and important temple
            dates.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="relative min-w-[220px] flex-1 xl:w-64">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-temple-brown"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search festival by name..."
              className="w-full rounded-xl border border-temple-border-soft bg-white py-2.5 pl-9 pr-3 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/40"
            />
          </label>
          <div className="flex items-center gap-1 rounded-xl border border-temple-border-soft bg-white px-1.5">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => changeMonth(-1)}
              className="grid size-8 place-items-center rounded-lg hover:bg-temple-gray"
            >
              <ChevronLeft size={17} />
            </button>
            <span className="min-w-32 text-center text-sm font-semibold text-temple-ink">
              {monthLabel.format(month)}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => changeMonth(1)}
              className="grid size-8 place-items-center rounded-lg hover:bg-temple-gray"
            >
              <ChevronRight size={17} />
            </button>
          </div>
          <button
            type="button"
            onClick={goToday}
            className="inline-flex items-center gap-2 rounded-xl border border-temple-border-soft bg-white px-3.5 py-2.5 text-xs font-semibold text-temple-ink"
          >
            <CalendarDays size={15} className="text-temple-gold-dark" />
            Today
          </button>
        </div>
      </header>

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.85fr)_minmax(320px,.9fr)]">
        <section className="temple-card overflow-hidden">
          <div className="grid grid-cols-7 bg-temple-gray text-center text-[10px] font-semibold uppercase tracking-wide text-temple-brown">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div key={day} className="py-3">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {days.map((date) => {
              const key = dateKey(date);
              const matches = (festivalData[key] || []).filter((event) =>
                event.name.toLowerCase().includes(search.trim().toLowerCase()),
              );
              const isSelected = key === selectedKey;
              const isToday = key === dateKey(today);
              const inMonth = date.getMonth() === month.getMonth();
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedDate(date)}
                  className={`relative flex min-h-[72px] flex-col items-start justify-between border-b border-r border-temple-border-soft p-2 text-left transition sm:min-h-[92px] sm:p-2.5 ${!inMonth ? "bg-[#f7f7f5] text-slate-400" : "bg-white text-temple-ink hover:bg-[#fffaf0]"} ${isSelected ? "z-[1] rounded-md border-2 border-temple-gold-dark bg-[#fff3dc]" : ""}`}
                >
                  <span
                    className={`flex items-center gap-1 text-xs font-semibold ${isToday && !isSelected ? "rounded-full bg-temple-gold px-2 py-1 text-temple-gold-dark" : isSelected ? "rounded-full bg-temple-gold-dark px-2 py-1 text-white" : ""}`}
                  >
                    {date.getDate()}
                    {isToday && (
                      <small className="text-[8px] uppercase">Today</small>
                    )}
                  </span>
                  {matches.length > 0 && (
                    <span className="mt-2 flex w-full flex-col gap-1">
                      <i
                        className={`absolute right-2 top-2 size-2 rounded-full ${matches[0].type === "major" ? "bg-temple-gold" : "bg-[#ffdea9]"}`}
                      />
                      {matches.slice(0, 1).map((event) => (
                        <span
                          key={event.name}
                          className={`mt-auto flex max-w-full items-center gap-1 truncate rounded-md px-1.5 py-1 text-[9px] font-semibold ${event.type === "major" ? "bg-temple-cream text-temple-gold-dark" : "bg-temple-gray text-temple-brown"}`}
                        >
                          <Sun size={11} className="shrink-0" />
                          <span className="truncate">{event.shortName}</span>
                        </span>
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <footer className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-3 text-[10px] font-semibold text-temple-brown sm:text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <i className="size-2.5 rounded-full bg-temple-gold" />
                Maha Utsav
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="size-2.5 rounded-full bg-[#ffdea9]" />
                Vrat &amp; Tithi
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="size-2.5 rounded-full border-2 border-[#c8b58d]" />
                Current Date
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={14} className="text-temple-gold-dark" />
              Vikram Samvat 2083 • Kartika Masa
            </span>
          </footer>
        </section>

        <aside className="space-y-4">
          <section className="temple-card p-4 sm:p-5">
            <header className="mb-4 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark">
                <CalendarDays size={19} />
              </span>
              <div>
                <h2 className="text-base font-semibold text-temple-ink">
                  Selected Date Details
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-temple-brown">
                  Panchang View
                </p>
              </div>
            </header>
            <div className="rounded-xl bg-temple-gray p-3.5">
              <h3 className="text-base font-semibold text-temple-ink">
                {selectedDate.toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </h3>
              <p className="mt-1 text-xs font-semibold text-temple-gold-dark">
                {selectedFestival?.tithi || "Daily Panchang"}
              </p>
            </div>
            {selectedFestival ? (
              <div className="mt-4">
                <h3 className="text-lg font-bold leading-tight text-temple-ink">
                  {selectedFestival.name}
                </h3>
                <p className="mt-2 text-xs leading-5 text-temple-brown">
                  {selectedFestival.description}
                </p>
                <div className="mt-4 space-y-2">
                  <StatTag
                    icon={Clock3}
                    label="Ritual Muhurat"
                    value={`${selectedFestival.time}${selectedFestival.time === "Full Day" ? "" : " – 09:30 PM"} (${selectedFestival.ritual})`}
                  />
                  <StatTag
                    icon={Landmark}
                    label="Shrine & Premises"
                    value={selectedFestival.location}
                  />
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-xl bg-temple-gray p-4 text-xs text-temple-brown">
                No festival is listed for this date. Daily temple darshan is
                available.
              </div>
            )}
          </section>

          <section className="temple-card p-4 sm:p-5">
            <header className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-temple-gray text-temple-gold-dark">
                  <Sunrise size={19} />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-temple-ink">
                    Upcoming Festivals
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold text-temple-brown">
                    Next 30 Days
                  </p>
                </div>
              </div>
              <span className="whitespace-nowrap text-xs font-semibold text-temple-gold-dark">
                {upcomingEvents.length} Scheduled
              </span>
            </header>
            <div className="space-y-2">
              {upcomingEvents.length ? (
                upcomingEvents.map(({ key, event }) => (
                  <FestivalListItem
                    key={key}
                    dateKey={key}
                    event={event}
                    selected={key === selectedKey}
                    onClick={() => selectFestival(key)}
                  />
                ))
              ) : (
                <p className="rounded-xl bg-temple-gray p-4 text-xs text-temple-brown">
                  No festivals match your search.
                </p>
              )}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
