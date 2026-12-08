export default function SectionTitle({ icon: Icon, title, sub, action }) {
  return (
    <div className="mb-2 flex h-[58px] items-center justify-between gap-3 px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="text-temple-gold-dark">
          <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="font-sans text-sm font-bold leading-5 text-temple-ink">
            {title}
          </h2>
          <p className="truncate text-xs text-temple-slate">{sub}</p>
        </div>
      </div>
      {action}
    </div>
  );
}
