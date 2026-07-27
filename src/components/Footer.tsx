import { Github, Workflow } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5">
            <Workflow className="h-4 w-4 text-indigo-400" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-medium text-white">Flowforge</p>
            <p className="text-xs text-slate-500">
              Blueprint gallery · for n8n builders
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-500">
          <a
            href="https://docs.n8n.io/workflows/importing/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-slate-300"
          >
            Import guide
          </a>
          <a
            href="https://n8n.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-slate-300"
          >
            <Github className="h-3.5 w-3.5" />
            n8n.io
          </a>
          <span className="text-slate-600">
            © {new Date().getFullYear()} Flowforge
          </span>
        </div>
      </div>
    </footer>
  );
}
