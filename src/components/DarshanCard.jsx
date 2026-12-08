import { Landmark, Radio, Volume2 } from "lucide-react";

export default function DarshanCard() {
  return (
    <section className="temple-card p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="m-0 inline-flex items-center gap-1.5 text-sm font-bold text-temple-ink">
          <Landmark size={14} /> Garbhagriha
        </h2>
        <span className="whitespace-nowrap rounded-full bg-temple-green-soft px-2.5 py-1 text-[11px] font-semibold text-temple-green">
          <i className="mr-1 inline-block size-1.5 rounded-full bg-temple-green" />
          Live Darshan Active
        </span>
      </div>
      <div className="relative h-[152px] overflow-hidden rounded-lg bg-[#160f0a] max-md:h-[210px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_53%,#e3a648_0%,#87501e_20%,#332117_42%,#140e09_75%)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_27px,#f0c17920_28px_30px,transparent_31px_53px)]" />
        <div className="absolute left-[23%] top-[10%] h-full w-[54%] rounded-t-[50%] border-[6px] border-b-0 border-[#bb7d32] bg-[radial-gradient(ellipse_at_50%_52%,#f0b84366,transparent_62%)] shadow-[0_0_0_7px_#3a2715,0_0_28px_#e19b365c]">
          <div className="absolute left-1/2 top-[34%] -translate-x-1/2 text-center text-xl leading-7 text-temple-cream drop-shadow-[0_0_8px_#ff9a21]">
            <Landmark size={28} strokeWidth={1.4} />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6 text-[11px] text-temple-white">
          <span>
            <i className="mr-1 inline-block size-1.5 rounded-full bg-temple-gold" />
            Main Shrine Cam · 1080p
          </span>
          <span className="flex items-center gap-1">
            <Volume2 size={12} />
            <Radio size={12} />
          </span>
        </div>
      </div>
    </section>
  );
}
