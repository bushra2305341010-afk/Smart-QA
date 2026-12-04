import { ShieldCheck } from "lucide-react";

/** Product mark: a verified shield on the brand indigo. */
export function BrandMark({ withName = false }: { withName?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-on-primary shadow-sm ring-1 ring-white/10">
        <ShieldCheck aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
      </span>
      {withName ? (
        <span className="text-sm font-semibold leading-tight">
          Smart Autonomous QA
        </span>
      ) : (
        <span className="sr-only">Smart Autonomous QA</span>
      )}
    </span>
  );
}
