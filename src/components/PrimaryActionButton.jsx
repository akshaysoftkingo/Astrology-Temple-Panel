export default function PrimaryActionButton({
  icon: Icon,
  children,
  type = "button",
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-temple-gold px-4 py-2 text-xs font-semibold text-temple-gold-dark shadow-sm hover:brightness-95 ${className}`}
    >
      {Icon && <Icon size={15} aria-hidden="true" />}
      {children}
    </button>
  );
}
