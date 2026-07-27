import { Workflow } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-inner shadow-white/5">
            <Workflow className="h-5 w-5 text-indigo-400 transition-transform duration-300 group-hover:rotate-12" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-white">
              Flowforge
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              n8n blueprint gallery
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-slate-400 sm:flex">
          <a
            href="#workflows"
            className="transition-colors duration-200 hover:text-white"
          >
            Workflows
          </a>
          <a
            href="#how"
            className="transition-colors duration-200 hover:text-white"
          >
            How it works
          </a>
          <a
            href="https://docs.n8n.io/workflows/importing/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-white"
          >
            n8n docs
          </a>
        </nav>

        <a
          href="#workflows"
          className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-all duration-300 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
        >
          Browse blueprints
        </a>
      </div>
    </header>
  );
}
