export default function PujaSectionHeader({
  icon: Icon,
  title,
  subtitle,
  step,
  divider = false,
}) {
  return (
    <div
      className={`flex items-start justify-between gap-4 ${divider ? "mb-5 border-b border-temple-border-soft pb-4" : "pb-4"}`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`grid size-9 shrink-0 place-items-center rounded-xl ${divider ? "bg-temple-gray text-temple-gold-dark" : "bg-[#fff1d9] text-temple-gold-dark"}`}
        >
          <Icon size={18} />
        </span>
        <div>
          <h2 className="text-base font-semibold text-temple-ink">{title}</h2>
          <p className={`${divider ? "" : "mt-1"} text-xs text-temple-brown`}>
            {subtitle}
          </p>
        </div>
      </div>
      {step && (
        <span className="shrink-0 text-[11px] font-bold tracking-wide text-temple-brown">
          {step} OF 4
        </span>
      )}
    </div>
  );
}
