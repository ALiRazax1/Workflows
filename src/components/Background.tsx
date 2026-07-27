/**
 * Fixed ambient background: layered radial glows + a faint grid.
 * Sits behind all content (z-0); the app shell is z-10.
 */
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-slate-950" />

      {/* Indigo top-left glow */}
      <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-indigo-600/15 blur-[120px]" />
      {/* Emerald bottom-right glow */}
      <div className="absolute -bottom-48 -right-40 h-[40rem] w-[40rem] rounded-full bg-emerald-500/10 blur-[130px]" />
      {/* Violet mid accent */}
      <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />

      {/* Faint grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(148 163 184 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(148 163 184 / 0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at 50% 0%, black 35%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 0%, black 35%, transparent 80%)",
        }}
      />

      {/* Top vignette for header legibility */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-slate-950/80 to-transparent" />
    </div>
  );
}
