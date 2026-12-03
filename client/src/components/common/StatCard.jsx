import { Link } from "react-router-dom";

const StatCard = ({ label, value, hint, to, actionLabel }) => {
  return (
    <div className="df-card df-card-interactive group p-5">
      <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#907cff]/10 blur-[50px] transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex items-start justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
          {label}
        </p>
        <span className="h-1.5 w-1.5 rounded-full bg-[#907cff]/60 shadow-[0_0_10px_1px_rgba(144,124,255,0.5)]" />
      </div>
      <p className="relative mt-3 font-display text-3xl font-semibold tracking-tight text-white">
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-zinc-500">{hint}</p> : null}
      {to ? (
        <Link
          to={to}
          className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#b8a7ff] transition hover:text-white"
        >
          {actionLabel}
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      ) : null}
    </div>
  );
};

export default StatCard;
