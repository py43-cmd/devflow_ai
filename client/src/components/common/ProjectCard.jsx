import { Link } from "react-router-dom";

const statusStyles = {
  ACTIVE: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
  COMPLETED: "border-[#907cff]/30 bg-[#907cff]/10 text-[#c0adff]",
  ARCHIVED: "border-white/10 bg-white/[0.03] text-zinc-400",
};

const ProjectCard = ({ project }) => {
  return (
    <div className="df-card df-card-interactive group flex h-full flex-col p-5">
      <div className="pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full bg-[#6a36fb]/12 blur-[55px] opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between gap-3">
        <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-zinc-50">
          {project.name}
        </h3>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${
            statusStyles[project.status] || statusStyles.ARCHIVED
          }`}
        >
          {project.status}
        </span>
      </div>

      {project.description ? (
        <p className="relative mt-2.5 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>
      ) : (
        <p className="relative mt-2.5 text-sm text-zinc-600">No description</p>
      )}

      {project.technologies?.length ? (
        <div className="relative mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-400"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 ? (
            <span className="self-center text-xs text-zinc-500">
              +{project.technologies.length - 6}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className="relative mt-auto pt-5">
        <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
          <Link
            to={`/projects/${project._id}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#b8a7ff] transition hover:text-white"
          >
            Open project
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
          <span className="h-1.5 w-1.5 rounded-full bg-[#907cff]/50" />
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
