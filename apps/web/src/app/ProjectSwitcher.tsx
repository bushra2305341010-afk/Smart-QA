import { ChevronsUpDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../api/projects";
import { useProjectTab } from "../hooks/useProjectId";

/** Switch project while staying on the same screen (graph → graph). */
export function ProjectSwitcher({ current }: { current: string | undefined }) {
  const projects = useProjects();
  const tab = useProjectTab();
  const navigate = useNavigate();
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
      <label htmlFor="project-switcher" className="sr-only text-sm font-medium text-muted lg:not-sr-only">
        Project
      </label>
      <div className="relative min-w-0 flex-1 sm:flex-none">
        <select
          id="project-switcher"
          className="field w-full cursor-pointer appearance-none truncate pr-8 font-medium sm:w-56"
          value={current ?? ""}
          disabled={projects.isPending}
          onChange={(e) => navigate(e.target.value ? `/projects/${e.target.value}/${tab}` : "/projects")}
        >
          <option value="">{projects.isPending ? "Loading…" : "All projects"}</option>
          {(projects.data ?? []).map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <ChevronsUpDown
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
}
