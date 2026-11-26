export default function Input({
  label,
  error,
  icon: Icon,
  className = "",
  inputClassName = "",
  id,
  ...props
}) {
  const inputId = id || props.name;
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-text-secondary"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
        )}
        <input
          id={inputId}
          className={`w-full rounded-xl border bg-bg-secondary py-2.5 text-sm text-text placeholder-muted outline-none transition-all duration-200 focus:border-[#10B981] focus:bg-card focus:ring-2 focus:ring-[#10B981]/20 ${
            Icon ? "pl-10 pr-3.5" : "px-3.5"
          } ${error ? "border-red-500/70" : "border-border hover:border-muted"} ${inputClassName}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
