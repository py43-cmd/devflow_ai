import { useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const getTitle = (pathname) => {
  if (pathname.startsWith("/projects/")) {
    return "Project Details";
  }
  if (pathname.startsWith("/projects")) {
    return "Projects";
  }
  if (pathname.startsWith("/tasks/")) {
    return "Task Details";
  }
  if (pathname.startsWith("/tasks")) {
    return "Tasks";
  }
  if (pathname.startsWith("/bugs/")) {
    return "Bug Details";
  }
  if (pathname.startsWith("/bugs")) {
    return "Bugs";
  }
  if (pathname.startsWith("/code-review")) {
    return "AI Code Review";
  }
  if (pathname.startsWith("/documentation")) {
    return "AI Documentation";
  }
  if (pathname.startsWith("/task-generator")) {
    return "AI Task Generator";
  }
  if (pathname.startsWith("/ai-assistant")) {
    return "AI Assistant";
  }
  if (pathname.startsWith("/dashboard")) {
    return "Dashboard";
  }
  return "DevFlow AI";
};

const Header = ({ onMenuClick }) => {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const initial = user?.name?.charAt(0).toUpperCase() || "?";

  return (
    <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-[#050507]/70 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2 text-zinc-400 transition hover:border-white/20 hover:text-zinc-100 lg:hidden"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
          <div>
            <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500">
              <span className="h-1 w-1 rounded-full bg-[#907cff]" />
              DevFlow
              <span className="text-zinc-700">/</span>
              Workspace
            </p>
            <h1 className="mt-0.5 font-display text-lg font-semibold tracking-tight text-zinc-50">
              {getTitle(pathname)}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-1 text-[11px] font-medium text-emerald-300 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 df-dot-live" />
            AI ready
          </span>
          <span className="hidden text-sm text-zinc-400 sm:inline">
            {user?.name}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(140deg,#907cff,#6a36fb)] text-xs font-semibold text-white ring-1 ring-white/20">
            {initial}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
