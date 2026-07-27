/**
 * Centralised Tailwind accent token map. Keeping the class strings here in
 * one place (rather than dynamically composing them) ensures Tailwind's
 * JIT compiler can see and emit every variant.
 */

export type AccentName =
  | "indigo"
  | "violet"
  | "emerald"
  | "amber"
  | "rose"
  | "cyan"
  | "sky"
  | "green"
  | "red"
  | "orange"
  | "slate"
  | "fuchsia"
  | "teal"
  | "lime"
  | "pink"
  | "blue"
  | "purple"
  | "yellow"
  | "gray"
  | "zinc"
  | "stone"
  | "coral"
  | "mint"
  | "sunset"
  | "gold"
  | "orchid"
  | "aqua"
  | "peach";

export interface Accent {
  text: string;
  ring: string;
  bg: string;
  border: string;
  glow: string;
}

export const ACCENTS: Record<AccentName, Accent> = {
  indigo: {
    text: "text-indigo-300",
    ring: "ring-indigo-400/40",
    bg: "bg-indigo-500/15",
    border: "border-indigo-400/30",
    glow: "bg-indigo-500/25",
  },
  violet: {
    text: "text-violet-300",
    ring: "ring-violet-400/40",
    bg: "bg-violet-500/15",
    border: "border-violet-400/30",
    glow: "bg-violet-500/25",
  },
  emerald: {
    text: "text-emerald-300",
    ring: "ring-emerald-400/40",
    bg: "bg-emerald-500/15",
    border: "border-emerald-400/30",
    glow: "bg-emerald-500/25",
  },
  amber: {
    text: "text-amber-300",
    ring: "ring-amber-400/40",
    bg: "bg-amber-500/15",
    border: "border-amber-400/30",
    glow: "bg-amber-500/25",
  },
  rose: {
    text: "text-rose-300",
    ring: "ring-rose-400/40",
    bg: "bg-rose-500/15",
    border: "border-rose-400/30",
    glow: "bg-rose-500/25",
  },
  cyan: {
    text: "text-cyan-300",
    ring: "ring-cyan-400/40",
    bg: "bg-cyan-500/15",
    border: "border-cyan-400/30",
    glow: "bg-cyan-500/25",
  },
  sky: {
    text: "text-sky-300",
    ring: "ring-sky-400/40",
    bg: "bg-sky-500/15",
    border: "border-sky-400/30",
    glow: "bg-sky-500/25",
  },
  green: {
    text: "text-green-300",
    ring: "ring-green-400/40",
    bg: "bg-green-500/15",
    border: "border-green-400/30",
    glow: "bg-green-500/25",
  },
  red: {
    text: "text-red-300",
    ring: "ring-red-400/40",
    bg: "bg-red-500/15",
    border: "border-red-400/30",
    glow: "bg-red-500/25",
  },
  orange: {
    text: "text-orange-300",
    ring: "ring-orange-400/40",
    bg: "bg-orange-500/15",
    border: "border-orange-400/30",
    glow: "bg-orange-500/25",
  },
  slate: {
    text: "text-slate-300",
    ring: "ring-slate-400/40",
    bg: "bg-slate-500/15",
    border: "border-slate-400/30",
    glow: "bg-slate-500/25",
  },
  fuchsia: {
    text: "text-fuchsia-300",
    ring: "ring-fuchsia-400/40",
    bg: "bg-fuchsia-500/15",
    border: "border-fuchsia-400/30",
    glow: "bg-fuchsia-500/25",
  },
  teal: {
    text: "text-teal-300",
    ring: "ring-teal-400/40",
    bg: "bg-teal-500/15",
    border: "border-teal-400/30",
    glow: "bg-teal-500/25",
  },
  lime: {
    text: "text-lime-300",
    ring: "ring-lime-400/40",
    bg: "bg-lime-500/15",
    border: "border-lime-400/30",
    glow: "bg-lime-500/25",
  },
  pink: {
    text: "text-pink-300",
    ring: "ring-pink-400/40",
    bg: "bg-pink-500/15",
    border: "border-pink-400/30",
    glow: "bg-pink-500/25",
  },
  blue: {
    text: "text-blue-300",
    ring: "ring-blue-400/40",
    bg: "bg-blue-500/15",
    border: "border-blue-400/30",
    glow: "bg-blue-500/25",
  },
  purple: {
    text: "text-purple-300",
    ring: "ring-purple-400/40",
    bg: "bg-purple-500/15",
    border: "border-purple-400/30",
    glow: "bg-purple-500/25",
  },
  yellow: {
    text: "text-yellow-300",
    ring: "ring-yellow-400/40",
    bg: "bg-yellow-500/15",
    border: "border-yellow-400/30",
    glow: "bg-yellow-500/25",
  },
  gray: {
    text: "text-gray-300",
    ring: "ring-gray-400/40",
    bg: "bg-gray-500/15",
    border: "border-gray-400/30",
    glow: "bg-gray-500/25",
  },
  zinc: {
    text: "text-zinc-300",
    ring: "ring-zinc-400/40",
    bg: "bg-zinc-500/15",
    border: "border-zinc-400/30",
    glow: "bg-zinc-500/25",
  },
  stone: {
    text: "text-stone-300",
    ring: "ring-stone-400/40",
    bg: "bg-stone-500/15",
    border: "border-stone-400/30",
    glow: "bg-stone-500/25",
  },
  coral: {
    text: "text-[#fb923c]",
    ring: "ring-[#fb923c]/40",
    bg: "bg-[#fb923c]/15",
    border: "border-[#fb923c]/30",
    glow: "bg-[#fb923c]/25",
  },
  mint: {
    text: "text-[#34d399]",
    ring: "ring-[#34d399]/40",
    bg: "bg-[#34d399]/15",
    border: "border-[#34d399]/30",
    glow: "bg-[#34d399]/25",
  },
  sunset: {
    text: "text-[#f43f5e]",
    ring: "ring-[#f43f5e]/40",
    bg: "bg-[#f43f5e]/15",
    border: "border-[#f43f5e]/30",
    glow: "bg-[#f43f5e]/25",
  },
  gold: {
    text: "text-[#d97706]",
    ring: "ring-[#d97706]/40",
    bg: "bg-[#d97706]/15",
    border: "border-[#d97706]/30",
    glow: "bg-[#d97706]/25",
  },
  orchid: {
    text: "text-[#8b5cf6]",
    ring: "ring-[#8b5cf6]/40",
    bg: "bg-[#8b5cf6]/15",
    border: "border-[#8b5cf6]/30",
    glow: "bg-[#8b5cf6]/25",
  },
  aqua: {
    text: "text-[#14b8a6]",
    ring: "ring-[#14b8a6]/40",
    bg: "bg-[#14b8a6]/15",
    border: "border-[#14b8a6]/30",
    glow: "bg-[#14b8a6]/25",
  },
  peach: {
    text: "text-[#fb923c]",
    ring: "ring-[#fb923c]/40",
    bg: "bg-[#fb923c]/15",
    border: "border-[#fb923c]/30",
    glow: "bg-[#fb923c]/25",
  },
};
