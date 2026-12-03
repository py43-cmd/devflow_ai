import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Button from "../../components/common/Button";
import CreateProjectModal from "../../components/common/CreateProjectModal";
import EmptyState from "../../components/common/EmptyState";
import Loading from "../../components/common/Loading";
import ProjectCard from "../../components/common/ProjectCard";
import StatCard from "../../components/common/StatCard";
import { useAuth } from "../../context/AuthContext";
import { getBugs } from "../../services/bugService";
import { getProjects } from "../../services/projectService";
import { getTasks } from "../../services/taskService";

const quickActions = [
  {
    to: "/ai-assistant",
    glyph: "✦",
    title: "AI Assistant",
    description: "Ask about this project, with cited answers.",
  },
  {
    to: "/code-review",
    glyph: "</>",
    title: "Code Review",
    description: "Score and fix issues in a snippet.",
  },
  {
    to: "/documentation",
    glyph: "▤",
    title: "API Docs",
    description: "Generate structured endpoint docs.",
  },
  {
    to: "/task-generator",
    glyph: "⚡",
    title: "Task Generator",
    description: "Turn a feature idea into task lists.",
  },
];

const Dashboard = () => {
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [totals, setTotals] = useState({ tasks: null, openBugs: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadTotals = useCallback(async (list) => {
    if (!list.length) {
      setTotals({ tasks: 0, openBugs: 0 });
      return;
    }

    const results = await Promise.allSettled(
      list.map(async (project) => {
        const [taskResponse, bugResponse] = await Promise.all([
          getTasks(project._id),
          getBugs(project._id),
        ]);

        return {
          tasks: taskResponse.data.tasks.length,
          openBugs: bugResponse.data.bugs.filter((bug) => bug.status === "OPEN")
            .length,
        };
      })
    );

    const summary = results.reduce(
      (acc, result) =>
        result.status === "fulfilled"
          ? {
              tasks: acc.tasks + result.value.tasks,
              openBugs: acc.openBugs + result.value.openBugs,
            }
          : acc,
      { tasks: 0, openBugs: 0 }
    );

    setTotals(summary);
  }, []);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getProjects();
      setProjects(data.data.projects);
      void loadTotals(data.data.projects);
    } catch {
      setError("Unable to load projects.");
    } finally {
      setLoading(false);
    }
  }, [loadTotals]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const stats = [
    {
      label: "Projects",
      value: projects.length,
      hint: "Workspaces you own",
    },
    {
      label: "Tasks",
      value: totals.tasks ?? "—",
      to: "/tasks",
      actionLabel: "View tasks",
      hint: "Across all projects",
    },
    {
      label: "Open bugs",
      value: totals.openBugs ?? "—",
      to: "/bugs",
      actionLabel: "Open tracker",
      hint: "Tracked issues",
    },
  ];

  const recentProjects = projects.slice(0, 3);

  const greeting = (() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  })();

  const firstName = user?.name?.split(" ")[0] || "developer";

  return (
    <div className="space-y-9">
      {/* Hero */}
      <section className="df-hero df-ring df-rise relative overflow-hidden rounded-3xl border border-white/[0.07] p-6 shadow-[0_50px_140px_-80px_rgba(106,54,251,0.9)] sm:p-9">
        <div className="pointer-events-none absolute inset-0 df-dots opacity-30" />
        <div className="pointer-events-none absolute -top-24 right-[-60px] h-[300px] w-[300px] rounded-full bg-[#6a36fb]/25 blur-[130px] animate-df-drift" />
        <div className="pointer-events-none absolute -bottom-28 left-[-80px] h-[280px] w-[280px] rounded-full bg-[#907cff]/18 blur-[130px] animate-df-drift [animation-delay:-10s]" />

        <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#907cff]/25 bg-[#907cff]/10 px-3 py-1 text-[11px] font-medium text-[#c0adff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#907cff] df-dot-live" />
              Project-aware AI workspace
            </span>

            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-[2.6rem]">
              {greeting},{" "}
              <span className="df-text-gradient">{firstName}.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Plan, track, review and document your project in one focused
              workspace — with an assistant that already knows the context.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button onClick={() => setIsModalOpen(true)}>
                <span aria-hidden="true" className="text-base leading-none">
                  +
                </span>
                New Project
              </Button>
              <Link
                to="/ai-assistant"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-[#907cff]/40 hover:bg-[#907cff]/10 hover:text-white"
              >
                Ask the assistant
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Context panel */}
          <div className="df-card relative hidden rounded-2xl p-4 lg:block">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Assistant context
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                <span className="h-1 w-1 rounded-full bg-emerald-400 df-dot-live" />
                Live
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {[
                "Project-scoped retrieval",
                "Schema-validated output",
                "Answers with citations",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#907cff]/30 bg-[#907cff]/10 text-[10px] text-[#c0adff]">
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-white/[0.06] bg-black/25 p-3">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#907cff]/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
                <span className="ml-auto font-mono text-[10px] text-zinc-500">
                  grounded · json
                </span>
              </div>
              <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-zinc-500">
                <span className="text-[#b8a7ff]">retrieve</span>
                <span className="text-zinc-600">(</span>project_id
                <span className="text-zinc-600">) → </span>
                <span className="text-[#b8a7ff]">answer</span>
                <span className="text-zinc-600">(</span>citations
                <span className="text-zinc-600">)</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="df-rise df-rise-1 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Quick AI tools */}
      <section className="df-rise df-rise-2">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
              AI Studio
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-zinc-100">
              Jump into a tool
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className="df-card df-card-interactive group flex flex-col gap-3 p-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#907cff]/25 bg-[linear-gradient(140deg,rgba(144,124,255,0.18),rgba(106,54,251,0.08))] font-mono text-sm font-semibold text-[#c0adff] transition group-hover:border-[#907cff]/50">
                {action.glyph}
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-zinc-100">
                  {action.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                  {action.description}
                </p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-[#b8a7ff]">
                Open
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent projects */}
      <section className="df-rise df-rise-3">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
              Workspace
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-zinc-100">
              Recent projects
            </h3>
          </div>
          {projects.length > 0 ? (
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#b8a7ff] transition hover:text-white"
            >
              View all <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>

        {loading ? (
          <Loading label="Loading projects..." />
        ) : error ? (
          <EmptyState
            title={error}
            description="Please try again."
            actionLabel="Retry"
            onAction={loadProjects}
          />
        ) : projects.length === 0 ? (
          <EmptyState
            title="No projects yet"
            description="Create your first project to start managing your development workflow with AI."
            actionLabel="Create Project"
            onAction={() => setIsModalOpen(true)}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentProjects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </section>

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={loadProjects}
      />
    </div>
  );
};

export default Dashboard;
