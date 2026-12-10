import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, UploadCloud } from "lucide-react";
import PrimaryActionButton from "../components/PrimaryActionButton.jsx";

const inputClass =
  "w-full rounded-xl border border-temple-border-soft bg-white px-3.5 py-2.5 text-xs text-temple-ink outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-temple-gold/40";

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-temple-ink">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function EditPrasadPage({ prasadItems = [], setPrasadItems }) {
  const { prasadId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const prasad = prasadItems.find((item) => item.id === Number(prasadId)) || state?.prasad;

  const [draft, setDraft] = useState(
    prasad
      ? {
        name: prasad.name,
        category: prasad.category || "Sweet Prasad",
        description: prasad.description,
        price: prasad.price,
        available: prasad.available,
        icon: prasad.icon,
      }
      : {
        name: "",
        category: "Sweet Prasad",
        description: "",
        price: "",
        available: true,
        icon: "cookie",
      }
  );
  const [imageName, setImageName] = useState(prasad?.image ? "Current image" : "");
  const [error, setError] = useState("");

  if (!prasad) {
    return (
      <main className="px-5 py-8 sm:px-7">
        <button
          onClick={() => navigate("/prasad")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-temple-brown"
        >
          <ArrowLeft size={18} /> Back to Prasad
        </button>
        <section className="temple-card mt-5 p-8 text-center">
          <h1 className="text-lg font-bold text-temple-ink">
            Prasad not found
          </h1>
          <p className="mt-2 text-xs text-temple-slate">
            This prasad may have been removed.
          </p>
        </section>
      </main>
    );
  }

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
    if (error) setError("");
  }

  function handleImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      setError("Choose a PNG, JPG, or WEBP image.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("The image must be 5MB or smaller.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      update("image", String(reader.result));
      setImageName(file.name);
    };
    reader.readAsDataURL(file);
  }

  function save(event) {
    event.preventDefault();
    setPrasadItems((current) =>
      current.map((item) =>
        item.id === prasad.id
          ? {
            ...item,
            name: draft.name.trim(),
            category: draft.category,
            description: draft.description.trim(),
            price: Number(draft.price),
            available: draft.available,
            image: draft.image || item.image,
          }
          : item
      )
    );
    navigate("/prasad");
  }

  return (
    <main className="space-y-5 px-5 pb-8 pt-5 sm:px-7">
      <button
        type="button"
        onClick={() => navigate("/prasad")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-temple-gold-dark hover:text-temple-ink"
      >
        <ArrowLeft size={18} /> Back to Prasad
      </button>
      <header>
        <h1 className="text-xl font-bold tracking-tight text-temple-ink sm:text-2xl">
          Edit Prasad
        </h1>
        <p className="mt-1 text-xs text-temple-brown sm:text-sm">
          Update prasad details and availability.
        </p>
      </header>

      <form onSubmit={save} className="space-y-5">
        <section className="temple-card space-y-5 p-5 sm:p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Prasad Name">
              <input
                required
                autoFocus
                value={draft.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="e.g., Kaju Katli Mahaprasad Box"
                className={inputClass}
              />
            </Field>
            <Field label="Category">
              <select
                value={draft.category}
                onChange={(event) => update("category", event.target.value)}
                className={inputClass}
              >
                {[
                  "Sweet Prasad",
                  "Dry Fruit Prasad",
                  "Panchamrit",
                  "Mahaprasad",
                  "Other Offering",
                ].map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </Field>
            <Field label="Price (₹)">
              <input
                required
                min="0"
                step="1"
                type="number"
                value={draft.price}
                onChange={(event) => update("price", event.target.value)}
                placeholder="101"
                className={inputClass}
              />
            </Field>
            <Field label="Availability">
              <select
                value={draft.available ? "Available" : "Unavailable"}
                onChange={(event) => update("available", event.target.value === "Available")}
                className={inputClass}
              >
                <option>Available</option>
                <option>Unavailable</option>
              </select>
            </Field>
          </div>

          <Field label="Description">
            <textarea
              rows={4}
              maxLength={300}
              value={draft.description}
              onChange={(event) => update("description", event.target.value)}
              placeholder="Enter prasad description..."
              className={`${inputClass} resize-y`}
            />
          </Field>

          <Field label="Prasad Image (Optional)">
            <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-temple-border-soft bg-white px-4 py-6 text-center transition hover:bg-temple-content">
              {draft.image || prasad.image ? (
                <span className="flex flex-col items-center gap-2">
                  <img
                    src={draft.image || prasad.image}
                    alt="Prasad preview"
                    className="h-24 w-36 rounded-lg object-cover"
                  />
                  <span className="text-xs font-medium text-temple-ink">
                    {imageName}
                  </span>
                  <span className="text-[10px] text-temple-gold-dark">
                    Choose another photo
                  </span>
                </span>
              ) : (
                <>
                  <span className="mb-2 text-temple-gold-dark">
                    <UploadCloud size={30} />
                  </span>
                  <span className="text-xs font-semibold text-temple-ink">
                    Upload Prasad Photo
                  </span>
                  <span className="mt-1 text-[10px] text-temple-brown">
                    Supports PNG, JPG, WEBP (Max 5MB)
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImage}
                className="sr-only"
              />
            </label>
          </Field>
          {error && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {error}
            </p>
          )}
        </section>

        <footer className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => navigate("/prasad")}
            className="rounded-xl bg-temple-gray px-4 py-2 text-xs font-semibold text-temple-ink"
          >
            Cancel
          </button>
          <PrimaryActionButton type="submit" icon={Check}>
            Save Changes
          </PrimaryActionButton>
        </footer>
      </form>
    </main>
  );
}
