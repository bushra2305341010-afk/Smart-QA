/**
 * Ingest → Understand → Plan → Design → Run → Report (docs/05 §4). Each step groups the
 * orchestrator's stages (apps/orchestrator/machine.py); a lock marks a human gate not yet passed.
 */
import { Check, Circle, CircleDot, Lock } from "lucide-react";
import type { StateOut } from "../api/types";

type Step = { label: string; stages: string[]; gate?: { stage: string; n: number } };

export const STEPS: Step[] = [
  { label: "Ingest", stages: ["ingest"] },
  { label: "Understand", stages: ["understand", "graph_review"], gate: { stage: "graph_review", n: 1 } },
  { label: "Plan", stages: ["plan", "plan_approval"], gate: { stage: "plan_approval", n: 2 } },
  { label: "Design", stages: ["design", "case_review"], gate: { stage: "case_review", n: 3 } },
  { label: "Run", stages: ["compile", "execute", "judge"] },
  { label: "Report", stages: ["bug_review", "report", "done"], gate: { stage: "bug_review", n: 4 } },
];

const STATUS_LABEL: Record<string, string> = {
  queued: "queued",
  running: "running",
  awaiting_approval: "awaiting approval",
  failed: "failed",
  cancelled: "cancelled",
  done: "done",
};

type Props = { current: StateOut | null | undefined };

export function StageStepper({ current }: Props) {
  const index = current ? STEPS.findIndex((s) => s.stages.includes(current.stage)) : -1;
  const finished = current?.stage === "done";
  return (
    <nav aria-label="Pipeline stages" className="flex min-w-0 items-center gap-3">
      <ol className="relative m-0 flex min-w-0 list-none items-center gap-1 overflow-x-auto p-0 text-xs [scrollbar-width:none]">
        {STEPS.map((step, i) => {
          const isCurrent = i === index && !finished;
          const done = finished || i < index;
          const awaiting = isCurrent && current?.status === "awaiting_approval";
          const locked = Boolean(step.gate) && !done;
          const state = done ? "done" : isCurrent ? STATUS_LABEL[current!.status] ?? current!.status : "not started";
          const Icon = done ? Check : isCurrent ? CircleDot : locked ? Lock : Circle;
          return (
            <li key={step.label} aria-current={isCurrent ? "step" : undefined} className="flex shrink-0 items-center gap-1">
              {i > 0 ? <span aria-hidden="true" className={`h-px w-3 ${done ? "bg-accent" : "bg-border"}`} /> : null}
              <span
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 ${
                  isCurrent
                    ? "border-primary bg-primary/10 font-semibold text-primary"
                    : done
                      ? "border-accent/40 bg-accent/10 text-accent"
                      : "border-border text-muted"
                }`}
              >
                <Icon aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.25} />
                <span>{step.label}</span>
                <span className="sr-only">
                  {`: ${state}`}
                  {locked && step.gate ? `, gate ${step.gate.n} not approved` : ""}
                </span>
                {step.gate ? (
                  <span aria-hidden="true" className="text-[10px] font-medium opacity-70">
                    G{step.gate.n}
                  </span>
                ) : null}
                {awaiting ? <span aria-hidden="true">· review</span> : null}
              </span>
            </li>
          );
        })}
      </ol>
      {!current ? <p className="m-0 hidden shrink-0 text-xs text-muted sm:block">Pipeline not started.</p> : null}
    </nav>
  );
}
