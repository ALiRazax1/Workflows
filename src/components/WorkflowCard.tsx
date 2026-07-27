import { ArrowUpRight, Layers } from "lucide-react";
import type { Workflow } from "../data/types";
import Badge from "./Badge";
import CanvasPreview from "./CanvasPreview";

interface WorkflowCardProps {
  workflow: Workflow;
  index: number;
  onSelect: (w: Workflow) => void;
}

export default function WorkflowCard({
  workflow,
  index,
  onSelect,
}: WorkflowCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(workflow)}
      aria-label={`Open details for ${workflow.title}`}
      className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-indigo-950/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/50"
    >
      {/* hover top sheen */}
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px scale-x-0 bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-slate-500">
          <Layers className="h-3.5 w-3.5" />
          <span className="font-mono text-[11px] tracking-wide">
            WF-{String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 group-hover:border-indigo-400/30 group-hover:bg-indigo-500/15 group-hover:text-indigo-200">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug text-white">
        {workflow.title}
      </h3>
      <p className="mt-1.5 text-sm text-slate-400">{workflow.tagline}</p>

      {/* Canvas preview */}
      <div className="mt-5">
        <CanvasPreview nodes={workflow.nodes} variant="card" />
      </div>

      {/* Integration badges */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {workflow.integrations.map((id) => (
          <Badge key={id} id={id} size="sm" />
        ))}
      </div>

      {/* Footer prompt */}
      <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-slate-500">
        <span>Click to view full spec</span>
        <span className="text-indigo-300/80 transition-colors duration-300 group-hover:text-indigo-200">
          + Copy JSON
        </span>
      </div>
    </button>
  );
}
