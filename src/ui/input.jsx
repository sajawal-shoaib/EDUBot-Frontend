import { forwardRef } from "react";

import { cn } from "../utils/cn";

/**
 * <Input label="Email Address" icon={Mail} type="email" placeholder="..." />
 * <Input label="Password" icon={Lock} type="password" error="Required" />
 */
const Input = forwardRef(function Input(
  { className, label, icon: Icon, error, id, ...props },
  ref
) {
  const inputId = id || props.name;

  return (
    <div>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          {label}
        </label>
      )}

      <div
        className={cn(
          "flex items-center rounded-xl border px-4 transition",
          error
            ? "border-red-300 focus-within:border-red-400 dark:border-red-500/50"
            : "border-slate-200 focus-within:border-indigo-400 dark:border-slate-600"
        )}
      >
        {Icon && <Icon className="text-slate-400 dark:text-slate-500" size={20} />}

        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full bg-transparent px-3 py-4 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500",
            className
          )}
          {...props}
        />
      </div>

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
});

export default Input;
