import { useCallback, useEffect, useMemo, useState } from "react";

import Button from "../../components/common/Button";
import CreateProjectModal from "../../components/common/CreateProjectModal";
import EmptyState from "../../components/common/EmptyState";
import Loading from "../../components/common/Loading";
import ProjectCard from "../../components/common/ProjectCard";
import { getProjects } from "../../services/projectService";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getProjects();
      setProjects(data.data.projects);
    } catch {
      setError("Unable to load projects.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return projects;
    }

    return projects.filter(
      (project) =>
        project.name.toLowerCase().includes(query) ||
        (project.description || "").toLowerCase().includes(query)
    );
  }, [projects, search]);

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
            <span className="h-1 w-1 rounded-full bg-[#907cff]" />
            Workspace
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white">
            Projects
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Manage your development projects and their AI context.
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <span aria-hidden="true" className="text-base leading-none">
            +
          </span>
          New Project
        </Button>
      </div>

      {projects.length > 0 ? (
        <div className="relative w-full max-w-sm">
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects..."
            className="df-input pl-10"
          />
        </div>
      ) : null}

      <section>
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
            description="Create your first project to start managing your development workflow."
            actionLabel="Create Project"
            onAction={() => setIsModalOpen(true)}
          />
        ) : filteredProjects.length === 0 ? (
          <EmptyState
            title="No matching projects"
            description="Try a different search term."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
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

export default Projects;
