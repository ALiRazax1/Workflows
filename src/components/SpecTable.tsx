import type { SpecRow } from "../data/types";

interface SpecTableProps {
  title: string;
  rows: SpecRow[];
  /** Accent dot color for the title row. */
  accent?: string;
}

/**
 * Minimal two-column spec table rendered as a clean key/value list.
 */
export default function SpecTable({
  title,
  rows,
  accent = "bg-indigo-400",
}: SpecTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <span className={`h-1.5 w-1.5 rounded-full ${accent}`} />
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
          {title}
        </h4>
      </div>
      <dl className="divide-y divide-white/5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[7rem_1fr] gap-3 px-4 py-2.5 text-sm"
          >
            <dt className="text-slate-500">{row.label}</dt>
            <dd className="text-slate-200">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
