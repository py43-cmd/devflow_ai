const variants = {
  primary:
    "bg-[linear-gradient(100deg,#907cff,#6a36fb_58%,#8a5afc)] text-white shadow-[0_14px_36px_-16px_rgba(106,54,251,0.95)] ring-1 ring-white/15 hover:brightness-110 focus-visible:ring-[#907cff]/50",
  secondary:
    "border border-white/[0.09] bg-white/[0.03] text-zinc-200 hover:border-white/20 hover:bg-white/[0.06] focus-visible:ring-white/20",
  danger:
    "bg-red-600 text-white shadow-[0_14px_36px_-18px_rgba(239,68,68,0.9)] hover:bg-red-500 focus-visible:ring-red-500/40",
  ghost:
    "text-zinc-300 hover:bg-white/[0.06] hover:text-white focus-visible:ring-white/15",
};

const Button = ({
  variant = "primary",
  type = "button",
  className = "",
  disabled = false,
  children,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-55 ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
