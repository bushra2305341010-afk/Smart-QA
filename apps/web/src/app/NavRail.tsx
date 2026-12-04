import {
  Bug,
  ClipboardCheck,
  FileDown,
  FolderKanban,
  KeyRound,
  ListChecks,
  type LucideIcon,
  Network,
  Play,
  Settings2,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useProjectId } from "../hooks/useProjectId";
import { BrandMark } from "./BrandMark";

type Item = { to: string; label: string; icon: LucideIcon; end?: boolean };

const PROJECT_ITEMS: Item[] = [
  { to: "setup", label: "Setup", icon: Settings2 },
  { to: "graph", label: "Graph", icon: Network },
  { to: "plan", label: "Plan", icon: ListChecks },
  { to: "cases", label: "Cases", icon: ClipboardCheck },
  { to: "runs", label: "Runs", icon: Play },
  { to: "bugs", label: "Bugs", icon: Bug },
  { to: "reports", label: "Reports", icon: FileDown },
];

type Variant = "rail" | "drawer";

const LINK: Record<Variant, { base: string; active: string }> = {
  rail: {
    base: "relative flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-[11px] font-medium text-sidebar-text/80 no-underline transition-colors duration-150 hover:bg-white/10 hover:text-white",
    active:
      "bg-white/15 text-white before:absolute before:-left-1 before:top-2 before:bottom-2 before:w-1 before:rounded-r before:bg-accent",
  },
  drawer: {
    base: "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-sidebar-text/90 no-underline transition-colors duration-150 hover:bg-white/10 hover:text-white",
    active: "bg-white/15 text-white",
  },
};

function NavItem({ to, label, icon: Icon, end, variant, onNavigate }: Item & { variant: Variant; onNavigate?: () => void }) {
  const style = LINK[variant];
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) => `${style.base} ${isActive ? style.active : ""}`}
    >
      <Icon aria-hidden="true" className={variant === "rail" ? "h-5 w-5" : "h-[18px] w-[18px]"} strokeWidth={1.75} />
      {label}
    </NavLink>
  );
}

/** The app's links. Project screens appear once a project is open. */
export function NavLinks({ variant, onNavigate }: { variant: Variant; onNavigate?: () => void }) {
  const pid = useProjectId();
  const gap = variant === "rail" ? "gap-1" : "gap-0.5";
  return (
    <>
      <div className={`flex flex-col ${gap}`}>
        <NavItem to="/projects" label="Projects" icon={FolderKanban} end variant={variant} onNavigate={onNavigate} />
        {pid ? (
          <>
            {variant === "drawer" ? (
              <p className="m-0 mt-4 px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-text/60">
                This project
              </p>
            ) : (
              <hr className="mx-2 my-1 border-white/10" />
            )}
            {PROJECT_ITEMS.map((i) => (
              <NavItem key={i.to} {...i} to={`/projects/${pid}/${i.to}`} variant={variant} onNavigate={onNavigate} />
            ))}
          </>
        ) : null}
      </div>
      <div className="mt-auto pt-2">
        <NavItem to="/settings/security" label="Security" icon={KeyRound} variant={variant} onNavigate={onNavigate} />
      </div>
    </>
  );
}

/** 72px navigation rail for tablet and desktop; phones use the drawer in the top bar. */
export function NavRail() {
  return (
    <nav
      aria-label="Main"
      className="sticky top-0 hidden h-screen w-[72px] shrink-0 flex-col gap-3 bg-sidebar px-2 py-3 md:flex"
    >
      <div className="flex justify-center pb-1">
        <BrandMark />
      </div>
      <NavLinks variant="rail" />
    </nav>
  );
}
