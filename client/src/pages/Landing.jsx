import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import CountUp from "../components/common/CountUp";
import Reveal from "../components/common/Reveal";
import { useAuth } from "../context/AuthContext";

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const features = [
  {
    title: "Project-scoped assistant",
    body: "Ask anything about the project and get answers that cite the exact task, bug or document used — never generic advice.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l1.8 4.6L18 9.5l-4.2 1.9L12 16l-1.8-4.6L6 9.5l4.2-1.9z" />
        <path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
      </svg>
    ),
  },
  {
    title: "Kanban task board",
    body: "Plan work across columns with filters, detail views and full CRUD — all attached to the right project.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M9 4v16M15 4v16" />
      </svg>
    ),
  },
  {
    title: "Bug tracker + AI triage",
    body: "Log issues, then let the assistant estimate severity, surface a likely root cause and suggest a fix.",
    icon: (
      <svg {...iconProps}>
        <path d="M8 9a4 4 0 0 1 8 0" />
        <rect x="8" y="9" width="8" height="10" rx="4" />
        <path d="M4 13h3M17 13h3M5 19l2.5-2M19 19l-2.5-2M5 7l2.5 2M19 7l-2.5 2" />
      </svg>
    ),
  },
  {
    title: "AI code review",
    body: "Paste up to 20,000 characters and get a score plus categorized, prioritized findings you can act on.",
    icon: (
      <svg {...iconProps}>
        <path d="M8 6l-5 6 5 6" />
        <path d="M16 6l5 6-5 6" />
        <path d="M13.5 4l-3 16" />
      </svg>
    ),
  },
  {
    title: "API documentation",
    body: "Describe an endpoint and generate structured docs — parameters, errors and examples — ready to copy.",
    icon: (
      <svg {...iconProps}>
        <path d="M5 4a2 2 0 0 1 2-2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
        <path d="M14 2v5h5" />
        <path d="M9 13h6M9 17h6" />
      </svg>
    ),
  },
  {
    title: "Grounded knowledge base",
    body: "Upload PDF, Markdown, JSON or source up to 10 MB. Chunks are embedded and retrieved by similarity with RAG.",
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    ),
  },
];

const steps = [
  {
    number: "01",
    title: "Create a project",
    body: "Give it a name, description and stack. Tasks, bugs, documents and chats stay isolated to that project.",
  },
  {
    number: "02",
    title: "Add your context",
    body: "Add tasks and bugs, or upload documents. Files are chunked, embedded and indexed for retrieval.",
  },
  {
    number: "03",
    title: "Ask or generate",
    body: "Chat, review code, draft docs or break down a feature. Every structured answer is schema-validated.",
  },
];

const guarantees = [
  "Per-feature JSON schemas reject malformed AI output",
  "Retrieved documents are fenced as untrusted evidence",
  "Every query is scoped to the authenticated user's project",
  "Typed errors map to user-safe HTTP responses",
];

const stats = [
  { value: "30", label: "offline tests" },
  { value: "5", label: "AI tools" },
  { value: "12", label: "data models" },
  { value: "0", label: "keys in the browser" },
];

const techStack = [
  "React 19",
  "Vite",
  "Express 5",
  "MongoDB",
  "Tailwind 4",
  "OpenAI-compatible",
];

const Logo = ({ compact = false }) => (
  <span className="flex items-center gap-2.5">
    <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(140deg,#907cff,#6a36fb_60%,#cb7bff)] text-[11px] font-bold tracking-wide text-white shadow-[0_12px_30px_-12px_rgba(106,54,251,0.9)]">
      DF
      <span className="absolute inset-0 rounded-xl ring-1 ring-white/25" />
    </span>
    {!compact && (
      <span className="font-display text-[15px] font-semibold tracking-tight text-white">
        DevFlow
        <span className="ml-1.5 rounded-md border border-[#907cff]/30 bg-[#907cff]/10 px-1.5 py-0.5 align-middle text-[9px] font-semibold uppercase tracking-[0.18em] text-[#c0adff]">
          AI
        </span>
      </span>
    )}
  </span>
);

const Landing = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSpotlight = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div className="relative overflow-x-hidden text-zinc-200">
      {/* Backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 df-grid opacity-50" />
        <div className="absolute -top-56 left-[6%] h-[520px] w-[520px] rounded-full bg-[#6a36fb]/20 blur-[160px] animate-df-drift" />
        <div className="absolute -top-24 right-[0%] h-[420px] w-[420px] rounded-full bg-[#907cff]/16 blur-[150px] animate-df-drift [animation-delay:-9s]" />
        <div className="absolute top-[55%] left-[45%] h-[420px] w-[620px] rounded-full bg-[#cb7bff]/7 blur-[170px]" />
      </div>

      {/* Scroll progress */}
      <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent">
        <div
          className="h-full bg-[linear-gradient(90deg,#907cff,#6a36fb,#cb7bff)] shadow-[0_0_12px_rgba(144,124,255,0.7)] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#050507]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <a href="#top" aria-label="DevFlow AI home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 text-sm text-zinc-400 md:flex">
            <a
              href="#features"
              className="rounded-lg px-3 py-2 transition hover:bg-white/[0.05] hover:text-white"
            >
              Features
            </a>
            <a
              href="#how"
              className="rounded-lg px-3 py-2 transition hover:bg-white/[0.05] hover:text-white"
            >
              How it works
            </a>
            <a
              href="#engine"
              className="rounded-lg px-3 py-2 transition hover:bg-white/[0.05] hover:text-white"
            >
              AI engine
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <Link
                to="/dashboard"
                className="df-shine inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(100deg,#907cff,#6a36fb_58%,#8a5afc)] px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_36px_-16px_rgba(106,54,251,0.95)] ring-1 ring-white/15 transition hover:brightness-110"
              >
                Open dashboard <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden rounded-xl px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.05] hover:text-white sm:inline-flex"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="df-shine inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(100deg,#907cff,#6a36fb_58%,#8a5afc)] px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_36px_-16px_rgba(106,54,251,0.95)] ring-1 ring-white/15 transition hover:brightness-110"
                >
                  Get started <span aria-hidden="true">→</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative scroll-mt-24 px-4 pb-16 pt-32 sm:px-6 sm:pt-40 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="df-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#907cff]/25 bg-[#907cff]/10 px-3 py-1 text-[11px] font-medium text-[#c0adff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#907cff] df-dot-live" />
              Final year project · MERN + AI
            </span>

            <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Plan. Review.
              <br />
              Document.{" "}
              <span className="df-text-gradient df-shimmer-text">With an AI that knows the project.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
              DevFlow AI is a project-aware workspace for developers. Tasks, bugs,
              code review, API docs and a grounded assistant — all in one place,
              all scoped to the project you are actually working on.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={user ? "/dashboard" : "/register"}
                className="df-shine inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(100deg,#907cff,#6a36fb_58%,#8a5afc)] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_-18px_rgba(106,54,251,0.95)] ring-1 ring-white/15 transition hover:brightness-110"
              >
                {user ? "Open dashboard" : "Start building free"}
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-[#907cff]/40 hover:bg-[#907cff]/10 hover:text-white"
              >
                See how it works
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="text-emerald-400">✓</span> No credit card
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-emerald-400">✓</span> Bring your own AI key
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-emerald-400">✓</span> PDF + RAG support
              </span>
            </div>
          </div>

          {/* Product mock */}
          <div className="df-rise df-rise-2 relative">
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_30%,rgba(106,54,251,0.35),transparent_70%)] blur-2xl animate-df-drift" />

            <div className="df-card df-ring relative overflow-hidden rounded-2xl p-2 shadow-[0_60px_160px_-60px_rgba(0,0,0,1)]">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2.5">
                <span className="h-2 w-2 rounded-full bg-red-400/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                <span className="ml-3 flex-1 truncate rounded-md border border-white/[0.06] bg-black/30 px-2 py-1 font-mono text-[9px] text-zinc-500">
                  devflow-ai.app/dashboard
                </span>
                <span className="hidden rounded-md border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-medium text-emerald-300 sm:inline">
                  live
                </span>
              </div>

              <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[104px_1fr]">
                {/* Mini sidebar */}
                <div className="hidden flex-col gap-1 border-r border-white/[0.05] p-2 sm:flex">
                  <div className="mb-2 flex items-center gap-1.5 px-1">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[linear-gradient(140deg,#907cff,#6a36fb)] text-[7px] font-bold text-white">
                      DF
                    </span>
                    <span className="text-[8px] font-semibold text-zinc-300">
                      DevFlow
                    </span>
                  </div>
                  {["Dashboard", "Projects", "Tasks", "Bugs", "Review", "Docs", "Assistant"].map(
                    (item, index) => (
                      <div
                        key={item}
                        className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[8px] ${
                          index === 0
                            ? "bg-white/[0.06] text-white"
                            : "text-zinc-500"
                        }`}
                      >
                        <span
                          className={`h-1 w-1 rounded-full ${
                            index === 0 ? "bg-[#907cff]" : "bg-zinc-700"
                          }`}
                        />
                        {item}
                      </div>
                    )
                  )}
                </div>

                {/* Mini content */}
                <div className="space-y-2.5 p-2.5 sm:p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.2em] text-zinc-600">
                        Dashboard
                      </p>
                      <p className="mt-0.5 font-display text-[11px] font-semibold text-white">
                        Good evening, Priyanshu
                      </p>
                    </div>
                    <span className="rounded-md bg-[linear-gradient(100deg,#907cff,#6a36fb)] px-1.5 py-1 text-[7px] font-semibold text-white">
                      + New
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      ["Projects", "4"],
                      ["Tasks", "18"],
                      ["Open bugs", "6"],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-1.5"
                      >
                        <p className="text-[6px] uppercase tracking-[0.12em] text-zinc-600">
                          {label}
                        </p>
                        <p className="font-display text-[12px] font-semibold text-white">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border border-white/[0.06] bg-black/25 p-2">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[linear-gradient(140deg,#907cff,#6a36fb)] text-[6px] font-bold text-white">
                        AI
                      </span>
                      <span className="text-[7px] font-medium text-zinc-400">
                        Assistant
                      </span>
                      <span className="ml-auto rounded-full border border-emerald-500/25 bg-emerald-500/10 px-1 py-0.5 text-[6px] text-emerald-300">
                        grounded
                      </span>
                    </div>
                    <p className="mt-1.5 text-[7px] leading-relaxed text-zinc-400">
                      Checkout fails when the cart total is zero. The bug report
                      says the guard is missing.
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {["Bug · checkout", "Task · totals", "Doc · payments.md"].map(
                        (chip) => (
                          <span
                            key={chip}
                            className="rounded border border-[#907cff]/25 bg-[#907cff]/10 px-1 py-0.5 text-[6px] text-[#c0adff]"
                          >
                            {chip}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5">
                    {["✦ Assistant", "</> Review", "▤ Docs", "⚡ Tasks"].map(
                      (tool) => (
                        <div
                          key={tool}
                          className="rounded-md border border-white/[0.06] bg-white/[0.02] px-1 py-1 text-center text-[6px] text-zinc-500"
                        >
                          {tool}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating chips */}
            <div className="absolute -left-3 top-[22%] hidden animate-df-float rounded-xl border border-white/[0.08] bg-[#0d0d0f]/90 px-2.5 py-1.5 text-[10px] text-zinc-300 shadow-lg backdrop-blur sm:block">
              <span className="mr-1.5 text-emerald-400">✓</span>
              JSON validated
            </div>
            <div className="absolute -right-2 bottom-[18%] hidden animate-df-float rounded-xl border border-white/[0.08] bg-[#0d0d0f]/90 px-2.5 py-1.5 text-[10px] text-zinc-300 shadow-lg backdrop-blur [animation-delay:-3s] sm:block">
              <span className="mr-1.5 text-[#907cff]">◆</span>
              Cited sources
            </div>
          </div>
        </div>
      </section>

      {/* Stack marquee */}
      <div className="border-y border-white/[0.06] bg-white/[0.01] py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-600">
              Built on a stack you can read
            </p>
            <div className="df-marquee-mask relative w-full overflow-hidden">
              <div className="df-marquee items-center text-sm text-zinc-500">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex shrink-0 items-center gap-8 pr-8"
                  >
                    {techStack.map((tech) => (
                      <span key={tech} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-[#907cff]/60" />
                        {tech}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#b8a7ff]/80">
              Everything in one place
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              One workspace, from{" "}
              <span className="df-text-gradient">idea to shipped.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              Stop stitching together five tools and a chat window. DevFlow keeps
              the project context attached to every action.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 70} className="h-full">
                <div
                  className="df-card df-card-interactive df-spotlight group h-full p-5"
                  onMouseMove={handleSpotlight}
                >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#907cff]/25 bg-[linear-gradient(140deg,rgba(144,124,255,0.18),rgba(106,54,251,0.08))] text-[#c0adff] transition group-hover:border-[#907cff]/50">
                  {feature.icon}
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-zinc-100">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  {feature.body}
                </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how"
        className="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.01] px-4 py-20 sm:px-6 sm:py-28 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#b8a7ff]/80">
              How it works
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Context first.{" "}
              <span className="df-text-gradient">Then the AI.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              The assistant is only as good as what it can see. DevFlow makes the
              project the unit of context.
            </p>
          </Reveal>

          <div className="relative mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-[#907cff]/30 to-transparent md:block" />
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 90}>
                <div className="df-card relative h-full p-6">
                <span className="font-display text-4xl font-semibold text-white/[0.08]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-zinc-100">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  {step.body}
                </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI engine */}
      <section
        id="engine"
        className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#b8a7ff]/80">
              Built to stay reliable
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              AI features that don&apos;t{" "}
              <span className="df-text-gradient">break silently.</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-500">
              Most AI demos fail the moment the model returns prose instead of
              JSON. DevFlow treats the model as an untrusted dependency.
            </p>

            <ul className="mt-7 space-y-3">
              {guarantees.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#907cff]/30 bg-[#907cff]/10 text-[10px] text-[#c0adff]">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs text-zinc-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 df-dot-live" />
              Works with OpenAI, Gemini, Groq, OpenRouter or a local model
            </div>
          </Reveal>

          {/* Terminal card */}
          <Reveal
            delay={120}
            className="df-card df-ring relative overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-red-400/70" />
              <span className="h-2 w-2 rounded-full bg-amber-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              <span className="ml-2 font-mono text-[10px] text-zinc-500">
                assistant.request
              </span>
              <span className="ml-auto rounded-full border border-[#907cff]/25 bg-[#907cff]/10 px-2 py-0.5 text-[9px] text-[#c0adff]">
                schema-checked
              </span>
            </div>

            <div className="space-y-4 p-5 font-mono text-[11px] leading-relaxed sm:text-xs">
              <div>
                <p className="text-zinc-500">
                  <span className="text-[#b8a7ff]">POST</span>{" "}
                  /api/projects/:id/ai/assistant
                </p>
                <p className="mt-2 text-zinc-600">{"{"}</p>
                <p className="pl-4 text-zinc-400">
                  "message":{" "}
                  <span className="text-emerald-300">
                    "Why does checkout fail on an empty cart?"
                  </span>
                </p>
                <p className="text-zinc-600">{"}"}</p>
              </div>

              <div className="border-t border-white/[0.06] pt-4">
                <p className="text-emerald-400">
                  200 OK <span className="text-zinc-600">· grounded</span>
                </p>
                <p className="mt-2 text-zinc-600">{"{"}</p>
                <p className="pl-4 text-zinc-400">
                  "answer":{" "}
                  <span className="text-emerald-300">
                    "The guard is missing in..."
                  </span>
                  ,
                </p>
                <p className="pl-4 text-zinc-400">"citations": [</p>
                <p className="pl-8 text-[#c0adff]">
                  {"{ "}
                  <span className="text-zinc-500">"type"</span>:{" "}
                  <span className="text-emerald-300">"bug"</span>,{" "}
                  <span className="text-zinc-500">"title"</span>:{" "}
                  <span className="text-emerald-300">"Empty cart crash"</span>
                  {" }"}
                </p>
                <p className="pl-4 text-zinc-400">]</p>
                <p className="text-zinc-600">
                  {"}"}
                  <span className="df-caret" />
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/30 px-3 py-2 text-[10px] text-zinc-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Validated · scoped to project · no prompt leaks
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/[0.06] bg-white/[0.01] px-4 py-12 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80} className="text-center">
              <p className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                <CountUp end={Number(stat.value)} />
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-10">
        <Reveal className="df-hero df-ring relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/[0.07] px-6 py-14 text-center shadow-[0_60px_160px_-80px_rgba(106,54,251,0.9)] sm:px-12">
          <div className="pointer-events-none absolute inset-0 df-dots opacity-25" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#907cff]/25 blur-[110px]" />
          <div className="relative">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#b8a7ff]/80">
              Ready when you are
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Stop re-explaining your project{" "}
              <span className="df-text-gradient">to every AI tool.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Create a project, add your context, and let the assistant work with
              what it actually knows.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to={user ? "/dashboard" : "/register"}
                className="df-shine inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(100deg,#907cff,#6a36fb_58%,#8a5afc)] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_-18px_rgba(106,54,251,0.95)] ring-1 ring-white/15 transition hover:brightness-110"
              >
                {user ? "Open dashboard" : "Create your account"}
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-[#907cff]/40 hover:bg-[#907cff]/10 hover:text-white"
              >
                Sign in
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="max-w-xs">
              <Logo />
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                A project-aware developer workspace with a grounded AI assistant.
                Built as a final year academic project.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
                  Product
                </p>
                <div className="mt-3 flex flex-col gap-2 text-zinc-400">
                  <a href="#features" className="transition hover:text-white">
                    Features
                  </a>
                  <a href="#how" className="transition hover:text-white">
                    How it works
                  </a>
                  <a href="#engine" className="transition hover:text-white">
                    AI engine
                  </a>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
                  Account
                </p>
                <div className="mt-3 flex flex-col gap-2 text-zinc-400">
                  <Link to="/login" className="transition hover:text-white">
                    Sign in
                  </Link>
                  <Link to="/register" className="transition hover:text-white">
                    Create account
                  </Link>
                  <Link to="/dashboard" className="transition hover:text-white">
                    Dashboard
                  </Link>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
                  Project
                </p>
                <div className="mt-3 flex flex-col gap-2 text-zinc-400">
                  <a
                    href="https://github.com/py43-cmd/devflow_ai"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    GitHub
                  </a>
                  <Link to="/login" className="transition hover:text-white">
                    Open app
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-600 sm:flex-row">
            <p>© {new Date().getFullYear()} DevFlow AI · Final year project</p>
            <p>MERN + AI · React 19 · Express 5 · MongoDB</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
