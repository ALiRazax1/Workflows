import { INTEGRATIONS, type IntegrationId } from "../data/types";
import { ACCENTS, type AccentName } from "../lib/accents";

interface BadgeProps {
  id: IntegrationId;
  size?: "sm" | "md";
  withIcon?: boolean;
}

export default function Badge({
  id,
  size = "md",
  withIcon = true,
}: BadgeProps) {
  const integration = INTEGRATIONS[id];
  if (!integration) return null;
  const Icon = integration.icon;
  const accent = ACCENTS[integration.accent as AccentName];

  const sizing =
    size === "sm"
      ? "px-2 py-0.5 text-[10px] gap-1"
      : "px-2.5 py-1 text-xs gap-1.5";
  const iconSize = size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5";

  return (
    <span
      className={`inline-flex items-center rounded-md border border-white/10 bg-white/5 font-medium text-slate-300 backdrop-blur-sm transition-colors duration-200 ${sizing}`}
    >
      {withIcon && (
        <Icon className={`${iconSize} ${accent.text}`} aria-hidden="true" />
      )}
      {integration.label}
    </span>
  );
}
