import { BadgeCheck, GitPullRequestArrow, Quote, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { BrandMark } from "../../app/BrandMark";

const PROMISES = [
  {
    icon: Quote,
    title: "Every expected result cites its source",
    body: "Each test step links to the exact sentence in your PRD or code. No quote, no guess: it becomes Unable to Verify.",
  },
  {
    icon: ShieldCheck,
    title: "You approve at four gates",
    body: "Product graph, test plan, test cases and bug filing all wait for a human decision.",
  },
  {
    icon: BadgeCheck,
    title: "Honest verdicts",
    body: "Pass, Fail, Flaky, Blocked, Test Error or Unable to Verify, with screenshots and traces as evidence.",
  },
  {
    icon: GitPullRequestArrow,
    title: "Open artifacts",
    body: "Playwright code, an Excel workbook and GitHub issues you can keep without the platform.",
  },
];

/** Sign-in and registration: the form on the right, what the product promises on the left (desktop). */
export function AuthLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen bg-bg text-text lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <aside className="relative hidden overflow-hidden bg-sidebar px-12 py-12 text-sidebar-text lg:flex lg:flex-col">
        <div className="text-white">
          <BrandMark withName />
        </div>
        <div className="my-auto max-w-md">
          <h2 className="m-0 text-3xl font-semibold leading-tight tracking-tight text-white">
            AI that tests your web app, and shows its sources.
          </h2>
          <ul className="m-0 mt-10 flex list-none flex-col gap-6 p-0">
            {PROMISES.map(({ icon: Icon, title: t, body }) => (
              <li key={t} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-accent ring-1 ring-white/10">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{t}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-sidebar-text/75">{body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="m-0 text-xs text-sidebar-text/60">Self-hosted · your data stays in your database</p>
      </aside>
      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <section className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <BrandMark withName />
          </div>
          <h1 className="m-0 text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="m-0 mb-6 mt-1 text-sm text-muted">Smart Autonomous QA</p>
          {children}
        </section>
      </main>
    </div>
  );
}
