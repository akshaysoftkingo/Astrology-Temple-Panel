import { ImagePlus, Images, Trash2 } from "lucide-react";

export default function PujaPhotosSection({
  photos = [],
  editable = false,
  onPhotosChange,
  onUpload,
  step,
  subtitle = "Temple ritual photos and sacred decor references.",
}) {
  function updatePhoto(index, changes) {
    onPhotosChange?.(
      photos.map((photo, photoIndex) =>
        photoIndex === index ? { ...photo, ...changes } : photo,
      ),
    );
  }

  return (
    <section className="temple-card p-5 sm:p-6">
      <header className="mb-5 flex items-start justify-between gap-4 border-b border-temple-border-soft pb-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-temple-cream text-temple-gold-dark">
            <Images size={18} />
          </span>
          <div>
            <h2 className="text-base font-semibold text-temple-ink">
              Puja Photos
            </h2>
            <p className="mt-1 text-xs text-temple-brown">{subtitle}</p>
          </div>
        </div>
        {step && (
          <span className="shrink-0 text-[11px] font-bold tracking-wide text-temple-brown">
            {step}
          </span>
        )}
      </header>

      <div className="grid gap-5 pt-1 md:grid-cols-3">
        {photos.map((photo, index) => (
          <figure
            key={`${photo.src}-${index}`}
            className="overflow-hidden rounded-xl border border-temple-border-soft bg-white shadow-sm"
          >
            <div
              className={`relative h-56 overflow-hidden sm:h-64 ${index === 1 ? "bg-[#482615]" : index === 2 ? "bg-[#18263b]" : "bg-[#70451e]"}`}
            >
              <img
                src={photo.src}
                alt={photo.title || photo.label || photo.name || "Puja ritual"}
                className="h-full w-full object-cover opacity-80"
              />
              {editable && (
                <button
                  type="button"
                  aria-label={`Remove ${photo.title || "photo"}`}
                  onClick={() =>
                    onPhotosChange(photos.filter((_, i) => i !== index))
                  }
                  className="absolute right-3 top-3 rounded-full bg-black/65 p-2 text-white hover:bg-black/80"
                >
                  <Trash2 size={16} />
                </button>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8">
                {editable ? (
                  <input
                    aria-label="Photo title"
                    className="w-full bg-transparent text-sm font-semibold text-white outline-none placeholder:text-white/70"
                    value={photo.title || photo.label || photo.name || ""}
                    onChange={(event) =>
                      updatePhoto(index, { title: event.target.value })
                    }
                  />
                ) : (
                  <figcaption className="text-sm font-semibold text-white">
                    {photo.title || photo.label || photo.name}
                  </figcaption>
                )}
              </div>
            </div>
            {editable ? (
              <textarea
                aria-label="Photo description"
                rows={2}
                className="block min-h-[64px] w-full resize-y bg-white p-3 text-xs font-medium leading-5 text-temple-brown outline-none focus:ring-2 focus:ring-inset focus:ring-temple-gold/50"
                value={photo.description || photo.name || ""}
                onChange={(event) =>
                  updatePhoto(index, { description: event.target.value })
                }
              />
            ) : (
              <p className="p-3 text-xs font-medium leading-5 text-temple-brown">
                {photo.description || photo.name}
              </p>
            )}
          </figure>
        ))}

        {editable && (
          <label className="flex min-h-[270px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-temple-border-soft bg-temple-gray/50 p-6 text-center hover:bg-temple-gray">
            <span className="mb-3 grid size-12 place-items-center rounded-full bg-white text-temple-gold-dark">
              <ImagePlus size={23} />
            </span>
            <span className="text-xs font-semibold text-temple-ink">
              Upload Ritual Photo
            </span>
            <span className="mt-1 text-xs text-temple-brown">
              Click or choose image files
            </span>
            <span className="mt-3 text-[11px] text-temple-brown">
              PNG, JPG, WEBP
            </span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              className="sr-only"
              onChange={onUpload}
            />
          </label>
        )}
      </div>
    </section>
  );
}
