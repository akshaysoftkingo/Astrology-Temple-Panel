import { useState } from "react";
import {
  BookOpen,
  CircleDot,
  CircleExclamationPoint,
  Droplet,
  Flame,
  Flower2,
  Infinity,
  Leaf,
  MoreVertical,
  Orbit,
  Plus,
  Search,
  Shield,
  Sparkles,
  Sun,
} from "lucide-react";

import PrimaryActionButton from "../components/PrimaryActionButton.jsx";
import { useNavigate } from "react-router-dom";

export const initialPujas = [
  {
    id: 1,
    name: "Ganesh Puja",
    description: "Vighnaharta invocation and blessing",
    category: "Ganesh Puja",
    price: 501,
    active: true,
    icon: "flame",
    ritualType: "Vedic Archana & Aarti",
    duration: "45 Mins",
    location: "Garbhagriha / Temple Mandap",
    detailLocation: "Main Garbhagriha",
    longDescription:
      "Special Ganesh Puja invoking Lord Vighnaharta to remove obstacles, bestow prosperity, and bring auspicious beginnings for devotees and their families.",
  },
  {
    id: 2,
    name: "Maha Rudrabhishek",
    description: "Grand Shiva abhishek with panchamrit",
    category: "Shiv Puja",
    price: 2100,
    active: true,
    icon: "drop",
  },
  {
    id: 3,
    name: "Satyanarayan Puja",
    description: "Full katha and divine prasad ritual",
    category: "Special Puja",
    price: 1100,
    active: true,
    icon: "book",
  },
  {
    id: 4,
    name: "Lakshmi Puja",
    description: "Prosperity and abundance grand ritual",
    category: "Lakshmi Puja",
    price: 751,
    active: true,
    icon: "flower",
  },
  {
    id: 5,
    name: "Navagraha Shanti Puja",
    description: "Planetary alignment and dosha nivaran",
    category: "Navagraha Puja",
    price: 1501,
    active: true,
    icon: "orbit",
  },
  {
    id: 6,
    name: "Durga Saptashati Path",
    description: "Sacred 700 verses recitation for divine protection",
    category: "Durga Puja",
    price: 2100,
    active: true,
    icon: "shield",
  },
  {
    id: 7,
    name: "Hanuman Chalisa Path",
    description: "108 avartan for courage and removing obstacles",
    category: "Hanuman Puja",
    price: 501,
    active: true,
    icon: "sparkles",
  },
  {
    id: 8,
    name: "Maha Mrityunjaya Jaap",
    description: "11,000 chants for vitality and health restoration",
    category: "Shiv Puja",
    price: 3100,
    active: true,
    icon: "infinity",
  },
  {
    id: 9,
    name: "Saraswati Puja",
    description: "Goddess of learning invocation for students",
    category: "Special Puja",
    price: 751,
    active: false,
    icon: "book",
  },
  {
    id: 10,
    name: "Vishnu Sahasranama Path",
    description: "1000 names recitation with tulsi archana",
    category: "Vishnu Puja",
    price: 1101,
    active: true,
    icon: "sun",
  },
  {
    id: 11,
    name: "Kaal Sarp Dosh Puja",
    description: "Specialized Vedic havan for dosha shanti",
    category: "Special Puja",
    price: 2501,
    active: true,
    icon: "circle",
  },
  {
    id: 12,
    name: "Tulsi Vivah Puja",
    description: "Auspicious ceremonial marriage of Tulsi and Vishnu",
    category: "Special Puja",
    price: 1100,
    active: true,
    icon: "leaf",
  },
];

const pujaIcons = {
  flame: Flame,
  drop: Droplet,
  book: BookOpen,
  flower: Flower2,
  orbit: Orbit,
  shield: Shield,
  sparkles: Sparkles,
  infinity: Infinity,
  sun: Sun,
  circle: CircleDot,
  leaf: Leaf,
};

const iconTones = {
  flame: "bg-temple-cream text-temple-gold-dark",
  drop: "bg-[#edf2ff] text-[#596477]",
  book: "bg-temple-cream text-temple-gold-dark",
  flower: "bg-temple-cream text-temple-gold-dark",
  orbit: "bg-[#eeeeec] text-[#596477]",
  shield: "bg-temple-cream text-temple-gold-dark",
  sparkles: "bg-temple-cream text-temple-gold-dark",
  infinity: "bg-[#edf2ff] text-[#596477]",
  sun: "bg-temple-cream text-temple-gold-dark",
  circle: "bg-[#edf2ff] text-[#596477]",
  leaf: "bg-[#eaf6ed] text-[#527653]",
};

function PujaIcon({ type }) {
  const Icon = pujaIcons[type] || Flame;
  return (
    <span
      className={`grid size-12 shrink-0 place-items-center rounded-xl ${iconTones[type] || iconTones.flame}`}
    >
      <Icon
        size={21}
        fill={type === "flame" || type === "drop" ? "currentColor" : "none"}
        strokeWidth={1.8}
      />
    </span>
  );
}

export default function PujaManagement({ pujas }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [openActionId, setOpenActionId] = useState(null);
  const categories = [
    "All Categories",
    ...new Set(pujas.map((puja) => puja.category)),
  ];
  const normalizedSearch = search.trim().toLowerCase();
  const filteredPujas = pujas.filter((puja) => {
    const matchesCategory =
      category === "All Categories" || puja.category === category;
    const matchesSearch =
      !normalizedSearch ||
      `${puja.name} ${puja.description} ${puja.category}`
        .toLowerCase()
        .includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="px-5 pb-8 pt-5 sm:px-7">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-temple-ink sm:text-xl">
            Puja Management
          </h1>
          <p className="mt-1 text-[11px] text-temple-brown sm:text-xs">
            Manage the puja services offered by your temple.
          </p>
        </div>
        <PrimaryActionButton icon={Plus} onClick={() => navigate("/puja/new")}>
          Add Puja
        </PrimaryActionButton>
      </header>

      <section className="temple-card mb-6 flex flex-wrap items-center gap-3 p-4 sm:p-5">
        <label className="flex min-w-[220px] flex-1 items-center gap-3 rounded-xl bg-temple-gray px-4 py-3.5 text-temple-brown">
          <Search size={19} className="shrink-0" />
          <input
            aria-label="Search puja services"
            placeholder="Search puja services by name or ritual..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full bg-transparent text-xs text-temple-ink outline-none placeholder:text-temple-brown"
          />
        </label>
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="min-w-[190px] rounded-xl bg-temple-gray px-4 py-3.5 text-xs text-temple-ink outline-none focus:ring-2 focus:ring-temple-gold/60"
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <span className="rounded-full bg-temple-gray px-4 py-3 text-xs font-semibold text-temple-brown">
          Showing {filteredPujas.length}{" "}
          {filteredPujas.length === 1 ? "service" : "services"}
        </span>
      </section>

      <section className="temple-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[30%]" /> {/* Puja Name */}
              <col className="w-[20%]" /> {/* Category */}
              <col className="w-[20%]" /> {/* Price */}
              <col className="w-[20%]" /> {/* Status */}
              <col className="w-[10%]" /> {/* Actions */}
            </colgroup>
            <thead className="bg-temple-gray text-[11px] font-semibold uppercase tracking-wide text-temple-brown">
              <tr>
                <th className="px-5 py-4">Puja Name</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Price</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPujas.map((puja) => (
                <tr key={puja.id} className="border-t border-temple-border-soft">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-4">
                      <PujaIcon type={puja.icon} />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-temple-ink">
                          {puja.name}
                        </p>
                        <p className="mt-0.5 text-xs text-temple-brown">
                          {puja.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="whitespace-nowrap rounded-full bg-temple-gray px-3 py-1.5 text-xs font-semibold text-temple-ink">
                      {puja.category}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-temple-ink">
                    &#8377;{puja.price.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${puja.active
                        ? "bg-temple-cream text-temple-gold-dark"
                        : "bg-temple-gray text-temple-brown"
                        }`}
                    >
                      <span
                        className={`size-2 rounded-full ${puja.active ? "bg-temple-gold-dark" : "bg-temple-brown"
                          }`}
                      />
                      {puja.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="relative px-5 py-4 text-right">
                    <button
                      type="button"
                      aria-label={`Actions for ${puja.name}`}
                      aria-expanded={openActionId === puja.id}
                      onClick={() =>
                        setOpenActionId((current) =>
                          current === puja.id ? null : puja.id,
                        )
                      }
                      className="rounded-lg p-1.5 text-temple-brown hover:bg-temple-gray"
                    >
                      <MoreVertical size={17} />
                    </button>
                    {openActionId === puja.id && (
                      <div className="absolute right-8 top-1/2 z-10 w-24 -translate-y-1/2 rounded-xl border border-temple-border-soft bg-white p-1.5 text-left shadow-lg">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/puja/${puja.id}`, { state: { puja } })
                          }
                          className="block w-full rounded-lg px-3 py-2 text-left text-xs text-temple-ink hover:bg-temple-gray"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/puja/${puja.id}/edit`, { state: { puja } })
                          }
                          className="block w-full rounded-lg px-3 py-2 text-left text-xs text-temple-ink hover:bg-temple-gray"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filteredPujas.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-xs text-temple-brown"
                  >
                    No puja services match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center gap-2 bg-temple-gray px-5 py-4 text-xs font-semibold text-temple-brown">
          <CircleExclamationPoint size={17} /> Active pujas are instantly
          bookable on the devotee darshan app
        </div>
      </section>
    </main>
  );
}
