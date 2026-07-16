import { cn } from "../utils/cn";
import { FEATURE_COLORS } from "../constants/colors";

/**
 * <Badge color="indigo">Dashboard Preview</Badge>
 * <Badge color="emerald" size="sm">Completed</Badge>
 */
export function Badge({ color = "indigo", size = "md", className, children }) {
  const palette = FEATURE_COLORS[color] ?? FEATURE_COLORS.indigo;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-semibold",
        palette.bg,
        palette.text,
        size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm",
        className
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
