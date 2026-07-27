import type { Workflow } from "../data/types";
import { WORKFLOWS } from "../data/workflows";
import WorkflowCard from "./WorkflowCard";

interface WorkflowGridProps {
  onSelect: (w: Workflow) => void;
}

export default function WorkflowGrid({ onSelect }: WorkflowGridProps) {
  return (
    <section
      id="workflows"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24"
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Workflow blueprint gallery
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            Three production-ready automations. Open any card to inspect the
            architecture spec and copy the n8n JSON.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {WORKFLOWS.length} blueprints available
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {WORKFLOWS.map((workflow, i) => (
          <WorkflowCard
            key={workflow.id}
            workflow={workflow}
            index={i}
            onSelect={onSelect}
          />
        ))}
      </div>

      {/* How it works */}
      <div
        id="how"
        className="mt-20 grid scroll-mt-20 grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md sm:grid-cols-3"
      >
        {[
          {
            n: "01",
            t: "Open a blueprint",
            d: "Click any card to reveal the full architecture spec and node flow.",
          },
          {
            n: "02",
            t: "Copy the JSON",
            d: "Hit “Copy Workflow JSON” — a valid n8n export lands on your clipboard.",
          },
          {
            n: "03",
            t: "Paste into n8n",
            d: "In an empty n8n canvas press Ctrl+V. Nodes and connections import instantly.",
          },
        ].map((s) => (
          <div
            key={s.n}
            className="rounded-xl border border-white/5 bg-white/[0.02] p-5"
          >
            <div className="font-mono text-xs text-indigo-300/80">{s.n}</div>
            <h3 className="mt-2 text-sm font-semibold text-white">{s.t}</h3>
            <p className="mt-1.5 text-sm text-slate-400">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
