import { motion } from "framer-motion";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  loading = false,
  disabled,
  type = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#10B981]/40 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer select-none";

  const variants = {
    primary:
      "bg-gradient-to-b from-[#10B981] to-[#059669] text-[#080B0A] hover:from-[#34D399] hover:to-[#10B981] glow-emerald-btn",
    secondary:
      "bg-surface text-text border border-border hover:bg-surface hover:border-[#10B981]/40",
    outline:
      "border border-border bg-card/80 text-text hover:bg-surface hover:border-[#10B981]/50",
    ghost:
      "text-text-secondary hover:text-text hover:bg-surface",
    danger:
      "bg-red-500/15 text-red-300 border border-red-500/30 hover:bg-red-500/25 hover:border-red-500/50",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs sm:text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm sm:text-base",
  };

  return (
    <motion.button
      type={type}
      disabled={disabled || loading}
      whileHover={disabled || loading ? undefined : { y: -1 }}
      whileTap={disabled || loading ? undefined : { scale: 0.98 }}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current/25 border-t-current" />
      )}
      {children}
    </motion.button>
  );
}
