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
  Orbit,
  Plus,
  Search,
  Shield,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

import PrimaryActionButton from "../components/PrimaryActionButton.jsx";
import PujaDetails from "../components/PujaDetails.jsx";

const initialPujas = [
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
  flame: "bg-[#fff0d6] text-temple-gold-dark",
  drop: "bg-[#edf2ff] text-[#596477]",
  book: "bg-[#fff0d6] text-temple-gold-dark",
  flower: "bg-[#fff0d6] text-temple-gold-dark",
  orbit: "bg-[#eeeeec] text-[#596477]",
  shield: "bg-[#fff0d6] text-temple-gold-dark",
  sparkles: "bg-[#fff0d6] text-temple-gold-dark",
  infinity: "bg-[#edf2ff] text-[#596477]",
  sun: "bg-[#fff0d6] text-temple-gold-dark",
  circle: "bg-[#edf2ff] text-[#596477]",
  leaf: "bg-[#eaf6ed] text-[#527653]",
};

const emptyPuja = {
  name: "",
  description: "",
  category: "Special Puja",
  price: "",
  active: true,
  icon: "flame",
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

function PujaDialog({ puja, mode, onClose, onSave }) {
  const [draft, setDraft] = useState(puja || emptyPuja);
  function update(event) {
    const { name, value, checked, type } = event.target;
    setDraft((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function submit(event) {
    event.preventDefault();
    onSave({ ...draft, price: Number(draft.price) || 0 });
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/40 p-4"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="puja-dialog-title"
        className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2
              id="puja-dialog-title"
              className="text-base font-bold text-temple-ink"
            >
              {mode === "add" ? "Add Puja" : "Edit Puja"}
            </h2>
            <p className="mt-1 text-xs text-temple-brown">
              Enter the service details shown to devotees.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="grid size-8 place-items-center rounded-lg bg-temple-gray text-temple-brown"
          >
            <X size={18} />
          </button>
        </div>
        <div className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-temple-brown">
              Puja Name
            </span>
            <input
              required
              name="name"
              value={draft.name}
              onChange={update}
              className="w-full rounded-xl bg-temple-gray px-3.5 py-3 text-xs outline-none focus:ring-2 focus:ring-temple-gold/60"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-temple-brown">
              Description
            </span>
            <textarea
              required
              name="description"
              value={draft.description}
              onChange={update}
              rows={3}
              className="w-full resize-y rounded-xl bg-temple-gray px-3.5 py-3 text-xs outline-none focus:ring-2 focus:ring-temple-gold/60"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-temple-brown">
                Category
              </span>
              <input
                required
                name="category"
                value={draft.category}
                onChange={update}
                className="w-full rounded-xl bg-temple-gray px-3.5 py-3 text-xs outline-none focus:ring-2 focus:ring-temple-gold/60"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-temple-brown">
                Price (INR)
              </span>
              <input
                required
                min="0"
                type="number"
                name="price"
                value={draft.price}
                onChange={update}
                className="w-full rounded-xl bg-temple-gray px-3.5 py-3 text-xs outline-none focus:ring-2 focus:ring-temple-gold/60"
              />
            </label>
          </div>
          <label className="flex items-center gap-2 text-xs text-temple-ink">
            <input
              type="checkbox"
              name="active"
              checked={draft.active}
              onChange={update}
              className="accent-[#efae24]"
            />{" "}
            Available for booking
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
          >
            Cancel
          </button>
          <PrimaryActionButton type="submit">Save Puja</PrimaryActionButton>
        </div>
      </form>
    </div>
  );
}

export default function PujaManagement() {
  const [pujas, setPujas] = useState(initialPujas);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [dialog, setDialog] = useState(null);
  const [selectedPuja, setSelectedPuja] = useState(null);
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

  function savePuja(puja, mode) {
    if (!mode) return;
    setPujas((current) =>
      mode === "add"
        ? [...current, { ...puja, id: Date.now() }]
        : current.map((item) => (item.id === puja.id ? puja : item)),
    );
    if (mode === "edit" && selectedPuja?.id === puja.id) {
      setSelectedPuja(puja);
    }
    setDialog(null);
  }

  function renderDialog() {
    if (!dialog) return null;
    return (
      <PujaDialog
        key={`${dialog.mode}-${dialog.puja.id || "new"}`}
        mode={dialog.mode}
        puja={dialog.puja}
        onClose={() => setDialog(null)}
        onSave={(puja) => savePuja(puja, dialog.mode)}
      />
    );
  }

  if (selectedPuja) {
    return (
      <>
        <PujaDetails
          puja={selectedPuja}
          onBack={() => setSelectedPuja(null)}
          onEdit={() => setDialog({ mode: "edit", puja: selectedPuja })}
        />
        {renderDialog()}
      </>
    );
  }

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
        <PrimaryActionButton
          icon={Plus}
          onClick={() => setDialog({ mode: "add", puja: emptyPuja })}
        >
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
          <table className="w-full min-w-[850px] border-collapse text-left">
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
                <tr
                  key={puja.id}
                  className="border-t border-temple-border-soft"
                >
                  <td className="px-5 py-4">
                    <div className="flex min-w-[340px] items-center gap-4">
                      <PujaIcon type={puja.icon} />
                      <div>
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
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${puja.active ? "bg-[#ffe0ad] text-[#493400]" : "bg-[#eeedea] text-temple-brown"}`}
                    >
                      <span
                        className={`size-2 rounded-full ${puja.active ? "bg-temple-gold-dark" : "bg-[#c9b99e]"}`}
                      />
                      {puja.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedPuja(puja)}
                        className="rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink hover:bg-[#eaeae7]"
                      >
                        View
                      </button>
                      <button
                        onClick={() => setDialog({ mode: "edit", puja })}
                        className="rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-gold-dark hover:bg-[#eaeae7]"
                      >
                        Edit
                      </button>
                    </div>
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

      {renderDialog()}
    </main>
  );
}
