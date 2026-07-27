import { ArrowDown, ClipboardPaste, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="fade-in flex flex-col items-start">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          Automation Architect &amp; AI Integrator
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
          Production-Ready n8n Automations{" "}
          <span className="text-slate-500">&amp; AI Workflows</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          A curated gallery of battle-tested workflow blueprints. Click any card
          to grab the JSON blueprint, then paste it directly into your own n8n
          instance — no rebuild, no wiring from scratch.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#workflows"
            className="group inline-flex items-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-5 py-2.5 text-sm font-medium text-indigo-100 transition-all duration-300 hover:border-indigo-300/50 hover:bg-indigo-500/25"
          >
            Explore workflows
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-400 backdrop-blur-sm">
            <ClipboardPaste className="h-4 w-4 text-emerald-400" />
            Copy JSON → paste into n8n canvas
          </div>
        </div>

        {/* Stat row */}
        <dl className="mt-14 grid w-full max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
          {[
            { k: "3", v: "Workflow blueprints" },
            { k: "8+", v: "Integrations wired" },
            { k: "<30s", v: "Median ack time" },
          ].map((s) => (
            <div key={s.v} className="bg-white/[0.02] px-5 py-4">
              <dt className="text-2xl font-semibold text-white">{s.k}</dt>
              <dd className="mt-1 text-xs text-slate-400">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
