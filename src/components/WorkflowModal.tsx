import { useEffect } from "react";
import { X } from "lucide-react";
import type { Workflow } from "../data/types";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import Badge from "./Badge";
import CanvasPreview from "./CanvasPreview";
import CopyButton from "./CopyButton";
import SpecTable from "./SpecTable";

interface WorkflowModalProps {
  workflow: Workflow;
  onClose: () => void;
}

export default function WorkflowModal({
  workflow,
  onClose,
}: WorkflowModalProps) {
  useBodyScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${workflow.id}`}
    >
      {/* Backdrop */}
      <div
        className="fade-in absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="modal-rise relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/50 backdrop-blur-2xl sm:rounded-2xl">
        {/* Sticky header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-6 py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              {workflow.integrations.map((id) => (
                <Badge key={id} id={id} size="sm" />
              ))}
            </div>
            <h2
              id={`modal-title-${workflow.id}`}
              className="mt-3 truncate text-xl font-semibold text-white sm:text-2xl"
            >
              {workflow.title}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{workflow.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Canvas preview */}
          <CanvasPreview
            nodes={workflow.nodes}
            variant="modal"
            className="mb-6"
          />

          {/* Business value */}
          <section className="mb-6">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Business value
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              {workflow.description}
            </p>
          </section>

          {/* Action */}
          <section className="mb-7 flex flex-col items-start gap-3 rounded-xl border border-indigo-400/20 bg-indigo-500/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-white">
                Grab the blueprint
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Copies a valid n8n workflow export to your clipboard.
              </p>
            </div>
            <CopyButton text={workflow.json} />
          </section>

          {/* Spec tables */}
          <section className="grid grid-cols-1 gap-4">
            <SpecTable
              title="Integrations"
              rows={workflow.specs.integrations}
              accent="bg-indigo-400"
            />
            <SpecTable
              title="Logic Handling"
              rows={workflow.specs.logic}
              accent="bg-violet-400"
            />
            <SpecTable
              title="Error Strategies"
              rows={workflow.specs.errors}
              accent="bg-emerald-400"
            />
          </section>
        </div>
      </div>
    </div>
  );
}
