import { Loader2 } from "lucide-react";

import { cn } from "../utils/cn";

const SIZES = {
  sm: 16,
  md: 24,
  lg: 36,
};

/**
 * <Loader />                     -> inline spinner
 * <Loader size="lg" label="Loading your notes..." fullScreen />
 */
export function Loader({ size = "md", label, fullScreen = false, className }) {
  const spinner = (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      <Loader2 size={SIZES[size]} className="animate-spin text-indigo-600" />
      {label && <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>}
    </div>
  );

  if (!fullScreen) return spinner;

  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center">
      {spinner}
    </div>
  );
}

export default Loader;
