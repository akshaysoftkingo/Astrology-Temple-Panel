export default function PujaSectionHeader({
  icon: Icon,
  title,
  subtitle,
  step,
  divider = false,
  action,
}) {
  return (
    <div
      className={`flex items-start justify-between gap-4 ${divider ? "mb-5 border-b border-temple-border-soft" : ""}`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`grid size-9 shrink-0 place-items-center rounded-xl ${divider ? "bg-temple-gray text-temple-gold-dark" : "bg-temple-cream text-temple-gold-dark"}`}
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
      {(step || action) && (
        <div
          className={`shrink-0 ${step && action ? "flex flex-col items-end gap-2" : ""}`}
        >
          {step && (
            <span className="text-[11px] font-bold tracking-wide text-temple-brown">
              {step} OF 4
            </span>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
