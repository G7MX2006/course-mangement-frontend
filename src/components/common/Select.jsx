import { ChevronDown } from "lucide-react";

export default function Select({
  label,
  error,
  children,
  className = "",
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
        <select
          id={inputId}
          className={`w-full appearance-none rounded-xl border bg-bg-secondary py-2.5 pl-3.5 pr-9 text-sm text-text outline-none transition-all duration-200 focus:border-[#10B981] focus:bg-card focus:ring-2 focus:ring-[#10B981]/20 ${
            error ? "border-red-500/70" : "border-border hover:border-muted"
          }`}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
        />
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
