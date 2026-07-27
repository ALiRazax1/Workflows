import { INTEGRATIONS, type IntegrationId } from "../data/types";
import { ACCENTS, type AccentName } from "../lib/accents";

interface CanvasPreviewProps {
  nodes: IntegrationId[];
  /** Compact renders a shorter single-row strip for the card. */
  variant?: "card" | "modal";
  className?: string;
}

/**
 * Mock n8n canvas: nodes laid out left → right connected by animated
 * SVG "flow" lines (marching-ants dash). Each node pulses to suggest
 * live execution. Purely decorative — stands in for a real screenshot.
 */
export default function CanvasPreview({
  nodes,
  variant = "card",
  className = "",
}: CanvasPreviewProps) {
  const resolved = nodes
    .map((id) => INTEGRATIONS[id])
    .filter(Boolean);
  if (resolved.length === 0) return null;

  const isModal = variant === "modal";
  const nodeSize = isModal ? 44 : 34;
  const gap = isModal ? 64 : 44;
  const padX = 28;
  const padY = 24;
  const usableWidth = resolved.length * nodeSize + (resolved.length - 1) * gap;
  const width = usableWidth + padX * 2;
  const height = nodeSize + padY * 2;

  const cy = height / 2;
  const centers = resolved.map((_, i) => padX + nodeSize / 2 + i * (nodeSize + gap));

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-slate-950/60 ${className}`}
    >
      {/* Canvas chrome — fake toolbar */}
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/60" />
          <span className="h-2 w-2 rounded-full bg-amber-400/60" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/60" />
        </div>
        <span className="font-mono text-[10px] tracking-wide text-slate-500">
          canvas.flow
        </span>
        <span className="font-mono text-[10px] text-emerald-400/80">
          ● live
        </span>
      </div>

      {/* The SVG canvas */}
      <div className="relative" style={{ minHeight: height }}>
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(rgb(148 163 184 / 0.4) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="xMidYMid meet"
          className="relative block"
          role="img"
          aria-label="Workflow canvas preview"
        >
          {/* Edges */}
          {centers.slice(0, -1).map((x, i) => {
            const x1 = x + nodeSize / 2;
            const x2 = centers[i + 1] - nodeSize / 2;
            const mid = (x1 + x2) / 2;
            return (
              <path
                key={`edge-${i}`}
                d={`M ${x1} ${cy} C ${mid} ${cy}, ${mid} ${cy}, ${x2} ${cy}`}
                fill="none"
                stroke="rgb(148 163 184 / 0.5)"
                strokeWidth={1.5}
                className="flow-line"
              />
            );
          })}

          {/* Nodes */}
          {resolved.map((node, i) => {
            const cx = centers[i];
            const accent = ACCENTS[node.accent as AccentName];
            const Icon = node.icon;
            return (
              <g key={`node-${node.id}`} transform={`translate(${cx}, ${cy})`}>
                {/* pulse ring */}
                <circle
                  r={nodeSize / 2 + 2}
                  className={accent.text}
                  style={{
                    animation: `node-pulse 2.4s ease-out ${i * 0.35}s infinite`,
                    transformOrigin: "center",
                    opacity: 0,
                  }}
                />
                {/* node body */}
                <circle
                  r={nodeSize / 2}
                  className={`${accent.text} ${accent.bg}`}
                  strokeWidth={1.5}
                  stroke="currentColor"
                  fill="currentColor"
                  fillOpacity={0.12}
                />
                {/* icon */}
                <foreignObject
                  x={-nodeSize / 2}
                  y={-nodeSize / 2}
                  width={nodeSize}
                  height={nodeSize}
                  style={{ pointerEvents: "none" }}
                >
                  <div
                    className={`flex h-full w-full items-center justify-center ${accent.text}`}
                  >
                    <Icon style={{ width: nodeSize * 0.45, height: nodeSize * 0.45 }} />
                  </div>
                </foreignObject>
                {/* label */}
                <text
                  y={nodeSize / 2 + 14}
                  textAnchor="middle"
                  className="fill-slate-400 font-mono"
                  style={{ fontSize: 10 }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
