import { forwardRef } from "react";
import { Loader2 } from "lucide-react";

import { cn } from "../utils/cn";

const VARIANTS = {
  primary:
    "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm focus-visible:ring-indigo-600",
  secondary:
    "bg-indigo-100 text-indigo-700 hover:bg-indigo-200 focus-visible:ring-indigo-400 dark:bg-indigo-500/20 dark:text-indigo-300 dark:hover:bg-indigo-500/30",
  outline:
    "border border-slate-200 text-slate-700 hover:bg-slate-50 focus-visible:ring-slate-400 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700",
  ghost:
    "text-slate-600 hover:bg-slate-100 focus-visible:ring-slate-400 dark:text-slate-300 dark:hover:bg-slate-700",
  danger:
    "bg-red-600 text-white hover:bg-red-700 shadow-sm focus-visible:ring-red-600",
};

const SIZES = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-6 text-base",
};

/**
 * <Button variant="primary" size="md" isLoading={false}>Save changes</Button>
 */
const Button = forwardRef(function Button(
  {
    className,
    variant = "primary",
    size = "md",
    isLoading = false,
    disabled = false,
    icon: Icon,
    children,
    type = "button",
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-60",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      {!isLoading && Icon && <Icon size={18} />}
      {children}
    </button>
  );
});

export default Button;
