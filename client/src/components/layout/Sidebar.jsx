import { NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const icons = {
  dashboard: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  ),
  projects: (
    <svg {...iconProps}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  ),
  tasks: (
    <svg {...iconProps}>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  bugs: (
    <svg {...iconProps}>
      <path d="M8 9a4 4 0 0 1 8 0" />
      <rect x="8" y="9" width="8" height="10" rx="4" />
      <path d="M4 13h3M17 13h3M5 19l2.5-2M19 19l-2.5-2M5 7l2.5 2M19 7l-2.5 2" />
    </svg>
  ),
  ai: (
    <svg {...iconProps}>
      <path d="M12 3l1.8 4.6L18 9.5l-4.2 1.9L12 16l-1.8-4.6L6 9.5l4.2-1.9z" />
      <path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
    </svg>
  ),
  codeReview: (
    <svg {...iconProps}>
      <path d="M8 6l-5 6 5 6" />
      <path d="M16 6l5 6-5 6" />
      <path d="M13.5 4l-3 16" />
    </svg>
  ),
  documentation: (
    <svg {...iconProps}>
      <path d="M5 4a2 2 0 0 1 2-2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
      <path d="M14 2v5h5" />
      <path d="M9 13h6M9 17h6" />
    </svg>
  ),
  taskGenerator: (
    <svg {...iconProps}>
      <path d="M12 3l1.8 4.6L18 9.5l-4.2 1.9L12 16l-1.8-4.6L6 9.5l4.2-1.9z" />
      <path d="M6 18h5M6 21h8" />
    </svg>
  ),
  settings: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4z" />
    </svg>
  ),
};

const navGroups = [
  {
    label: "Workspace",
    items: [
      { label: "Dashboard", to: "/dashboard", icon: icons.dashboard },
      { label: "Projects", to: "/projects", icon: icons.projects },
      { label: "Tasks", to: "/tasks", icon: icons.tasks },
      { label: "Bugs", to: "/bugs", icon: icons.bugs },
    ],
  },
  {
    label: "AI Studio",
    items: [
      { label: "Code Review", to: "/code-review", icon: icons.codeReview },
      { label: "Documentation", to: "/documentation", icon: icons.documentation },
      { label: "Task Generator", to: "/task-generator", icon: icons.taskGenerator },
      { label: "AI Assistant", to: "/ai-assistant", icon: icons.ai },
    ],
  },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {isOpen ? (
        <div
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/[0.06] bg-[#08080b]/90 backdrop-blur-2xl transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(80%_100%_at_50%_0%,rgba(144,124,255,0.16),transparent_70%)]" />

        <div className="relative flex items-center gap-3 px-5 py-5">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[linear-gradient(140deg,#907cff,#6a36fb_60%,#cb7bff)] text-sm font-bold tracking-wide text-white shadow-[0_12px_30px_-12px_rgba(106,54,251,0.9)]">
            DF
            <span className="absolute inset-0 rounded-xl ring-1 ring-white/25" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-[15px] font-semibold tracking-tight text-white">
              DevFlow
              <span className="ml-1.5 rounded-md border border-[#907cff]/30 bg-[#907cff]/10 px-1.5 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c0adff]">
                AI
              </span>
            </p>
            <p className="mt-0.5 text-[11px] text-zinc-500">
              Project-aware workspace
            </p>
          </div>
        </div>

        <nav className="relative flex-1 space-y-6 overflow-y-auto px-3 py-4">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-600">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                        isActive
                          ? "bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                          : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`absolute inset-y-2 left-0 w-[2px] rounded-full bg-[linear-gradient(180deg,#907cff,#6a36fb)] transition-opacity ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        <span
                          className={`transition ${
                            isActive
                              ? "text-[#b8a7ff] drop-shadow-[0_0_10px_rgba(144,124,255,0.5)]"
                              : "text-zinc-500 group-hover:text-zinc-300"
                          }`}
                        >
                          {item.icon}
                        </span>
                        {item.label}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-600">
              Account
            </p>
            <div className="flex cursor-not-allowed items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-zinc-600">
              <span className="flex items-center gap-3">
                {icons.settings}
                Settings
              </span>
              <span className="rounded-full border border-white/[0.07] px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-zinc-600">
                Soon
              </span>
            </div>
          </div>
        </nav>

        <div className="relative border-t border-white/[0.06] p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(140deg,#907cff,#6a36fb)] text-sm font-semibold text-white ring-1 ring-white/20">
              {user?.name?.charAt(0).toUpperCase() || "?"}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-zinc-100">
                {user?.name}
              </p>
              <p className="truncate text-[11px] text-zinc-500">{user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-sm text-zinc-300 transition hover:border-[#907cff]/35 hover:bg-[#907cff]/10 hover:text-white"
          >
            Log out
          </button>
          <p className="mt-3 text-center text-[10px] uppercase tracking-[0.22em] text-zinc-600">
            v1.0 · Final year build
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
