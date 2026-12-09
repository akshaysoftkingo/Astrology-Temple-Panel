import { Maximize, Video, Volume2 } from "lucide-react";

export default function DarshanCard() {
  return (
    <section className="temple-card p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="m-0 inline-flex items-center gap-1.5 text-sm font-bold text-temple-ink">
          <Video size={16} /> Garbhagriha
        </h2>
        <span className="whitespace-nowrap rounded-full bg-temple-green-soft px-2.5 py-1 text-[11px] font-semibold text-temple-green">
          <i className="mr-1 inline-block size-1.5 rounded-full bg-temple-green" />
          Live Darshan Active
        </span>
      </div>
      <div className="relative h-[170px] w-full overflow-hidden rounded-lg bg-[#160f0a] max-md:h-[190px]">
        <img
          src="/images/live-darshan.svg"
          alt="Live darshan at the Garbhagriha"
          className="absolute inset-0 size-full object-cover"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6 text-[11px] text-temple-white">
          <span>
            <i className="mr-1 inline-block size-1.5 rounded-full bg-temple-gold" />
            Main Shrine Cam · 1080p
          </span>
          <span className="flex items-center gap-3">
            <Volume2 size={14} />
            <Maximize size={14} />
          </span>
        </div>
      </div>
    </section>
  );
}
