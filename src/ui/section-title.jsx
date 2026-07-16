import { Badge } from "./badge";
import { cn } from "../utils/cn";

/**
 * Replaces the eyebrow + heading + description block repeated across
 * features.jsx, faq.jsx, testimonials.jsx, and dashboard-preview.jsx:
 *
 * <SectionTitle
 *   eyebrow="Features"
 *   title="Everything you need to study smarter"
 *   description="EDUBot combines AI-powered tools into one beautiful platform..."
 * />
 */
export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && <Badge color="indigo">{eyebrow}</Badge>}

      <h2 className="mt-6 text-5xl font-bold text-slate-900 dark:text-white">{title}</h2>

      {description && (
        <p
          className={cn(
            "mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300",
            align === "center" && "mx-auto max-w-3xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
