import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLogout, useMe } from "../api/auth";
import { useCosts, usePipeline } from "../api/projects";
import { useProjectEvents } from "../api/runs";
import { CostMeter } from "../components/CostMeter";
import { StageStepper } from "../components/StageStepper";
import { useProjectId } from "../hooks/useProjectId";
import { MobileNav } from "./MobileNav";
import { ProjectSwitcher } from "./ProjectSwitcher";
import { ThemeToggle } from "./ThemeToggle";

/** Owns the project's live event stream (one per page) and the pipeline poll fallback. */
function ProjectBar({ pid }: { pid: string }) {
  const live = useProjectEvents(pid);
  const pipeline = usePipeline(pid, live ? false : 10_000);
  return (
    <div className="border-t border-border px-3 py-2 sm:px-4">
      <StageStepper current={pipeline.data?.current} />
    </div>
  );
}

function ProjectCost({ pid }: { pid: string }) {
  const costs = useCosts(pid);
  return costs.data ? <CostMeter spent={costs.data.month.spent_usd} cap={costs.data.month.cap_usd} /> : null;
}

function initials(email: string): string {
  return email.slice(0, 1).toUpperCase();
}

/** Row 1: menu (phones) · project switcher · cost · theme · account. Row 2 (in a project): pipeline. */
export function TopBar() {
  const pid = useProjectId();
  const me = useMe();
  const logout = useLogout();
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
      <div className="flex h-14 items-center gap-2 px-3 sm:gap-3 sm:px-4">
        <MobileNav />
        <ProjectSwitcher current={pid} />
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          {pid ? (
            <span className="hidden sm:block">
              <ProjectCost pid={pid} />
            </span>
          ) : null}
          <ThemeToggle />
          {me.data ? (
            <span className="flex items-center gap-2 pl-1">
              <span
                aria-hidden="true"
                className="hidden h-8 w-8 place-items-center sm:grid rounded-full bg-surface-2 text-xs font-semibold text-text ring-1 ring-border"
              >
                {initials(me.data.email)}
              </span>
              <span className="hidden max-w-[16rem] truncate text-sm text-muted lg:inline">{me.data.email}</span>
            </span>
          ) : null}
          <button
            type="button"
            className="icon-btn sm:inline-flex sm:w-auto sm:gap-2 sm:px-3"
            onClick={() => logout.mutate(undefined, { onSettled: () => navigate("/login") })}
          >
            <LogOut aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="sr-only text-sm font-semibold sm:not-sr-only">Sign out</span>
          </button>
        </div>
      </div>
      {pid ? <ProjectBar pid={pid} /> : null}
    </header>
  );
}
