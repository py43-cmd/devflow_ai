const features = [
  {
    title: "Grounded answers",
    body: "The assistant cites the project, task, bug or document it used.",
  },
  {
    title: "Validated output",
    body: "Every AI response is checked against a per-feature JSON schema.",
  },
  {
    title: "Isolated knowledge",
    body: "Retrieval is scoped to your project — no cross-project leaks.",
  },
];

const AuthLayout = ({ title, subtitle, children, footer }) => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 df-grid opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(140%_140%_at_50%_0%,rgba(144,124,255,0.22),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_90%_at_15%_85%,rgba(106,54,251,0.18),transparent_75%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_85%_15%,rgba(203,123,255,0.14),transparent_80%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#907cff]/60 to-transparent" />
        <div className="absolute -top-[340px] left-1/2 h-[680px] w-[680px] -translate-x-1/2 animate-[pulse-slow_14s_ease-in-out_infinite] rounded-full bg-[conic-gradient(from_200deg_at_50%_50%,rgba(144,124,255,0),rgba(144,124,255,0.4),rgba(106,54,251,0.32),rgba(203,123,255,0.22),rgba(144,124,255,0))] opacity-70 blur-[130px]" />
        <div className="absolute -bottom-[300px] left-1/2 h-[600px] w-[600px] -translate-x-1/2 animate-[pulse-slow_18s_ease-in-out_infinite_reverse] rounded-full bg-[radial-gradient(circle,rgba(106,54,251,0.24),transparent_68%)] blur-[150px]" />
      </div>

      <div className="w-full max-w-5xl">
        <div className="df-ring grid overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0a090d]/80 shadow-[0_60px_200px_-80px_rgba(106,54,251,0.9)] backdrop-blur-2xl lg:grid-cols-[1.05fr_1fr]">
          {/* Brand / story panel */}
          <div className="relative hidden overflow-hidden border-r border-white/[0.06] p-10 lg:flex lg:flex-col">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgba(144,124,255,0.16),transparent_60%)]" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#6a36fb]/20 blur-[110px]" />

            <div className="relative flex items-center gap-3">
              <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(140deg,#907cff,#6a36fb_60%,#cb7bff)] text-sm font-bold tracking-wide text-white shadow-[0_16px_40px_-14px_rgba(106,54,251,0.9)]">
                DF
                <span className="absolute inset-0 rounded-2xl ring-1 ring-white/25" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-lg font-semibold tracking-tight text-white">
                  DevFlow AI
                </p>
                <p className="text-[10px] uppercase tracking-[0.32em] text-[#b8a7ff]/80">
                  Intelligent workspace
                </p>
              </div>
            </div>

            <div className="relative mt-14">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#907cff]/25 bg-[#907cff]/10 px-3 py-1 text-[11px] font-medium text-[#c0adff]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#907cff] df-dot-live" />
                Built for real projects
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-white">
                Your project&apos;s
                <br />
                <span className="df-text-gradient">second brain.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
                Plan tasks, track bugs, review code and document APIs — with an AI
                assistant that actually knows the project it is working on.
              </p>

              <ul className="mt-8 space-y-4">
                {features.map((feature) => (
                  <li key={feature.title} className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#907cff]/30 bg-[#907cff]/10 text-[10px] text-[#c0adff]">
                      ✓
                    </span>
                    <div>
                      <p className="text-sm font-medium text-zinc-100">
                        {feature.title}
                      </p>
                      <p className="text-xs leading-relaxed text-zinc-500">
                        {feature.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-auto flex items-center gap-6 pt-10 text-xs text-zinc-500">
              <span>
                <span className="font-display text-base font-semibold text-zinc-200">
                  30
                </span>{" "}
                offline tests
              </span>
              <span className="h-3 w-px bg-white/10" />
              <span>
                <span className="font-display text-base font-semibold text-zinc-200">
                  5
                </span>{" "}
                AI tools
              </span>
              <span className="h-3 w-px bg-white/10" />
              <span>
                <span className="font-display text-base font-semibold text-zinc-200">
                  RAG
                </span>{" "}
                grounded
              </span>
            </div>
          </div>

          {/* Form panel */}
          <div className="relative p-6 sm:p-10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#907cff]/70 to-transparent" />
            <div className="pointer-events-none absolute -top-16 left-1/2 h-32 w-64 -translate-x-1/2 rounded-full bg-[#907cff]/20 blur-[90px]" />

            <div className="relative">
              {/* Compact brand for mobile */}
              <div className="mb-8 flex items-center gap-3 lg:hidden">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[linear-gradient(140deg,#907cff,#6a36fb_60%,#cb7bff)] text-sm font-bold text-white ring-1 ring-white/25">
                  DF
                </span>
                <div className="leading-tight">
                  <p className="font-display text-base font-semibold text-white">
                    DevFlow AI
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#b8a7ff]/80">
                    Intelligent workspace
                  </p>
                </div>
              </div>

              <h1 className="font-display text-3xl font-semibold tracking-tight text-white">
                {title}
              </h1>
              <p className="mt-2 text-sm text-zinc-400">{subtitle}</p>

              <div className="mt-8">{children}</div>

              {footer ? (
                <p className="mt-6 text-center text-sm text-zinc-500">{footer}</p>
              ) : null}
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-600">
          DevFlow AI · Final year academic project · Not a hosted SaaS
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;
