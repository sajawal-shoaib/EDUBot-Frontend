import { Sparkles, User, AlertCircle } from "lucide-react";

import { cn } from "../../utils/cn";

/**
 * <Message role="user" content="..." timestamp={Date.now()} />
 * <Message role="assistant" content="..." isError />
 */
function Message({ role, content, isError = false }) {
  const isUser = role === "user";

  return (
    <div className={cn("flex items-start gap-3", isUser && "flex-row-reverse")}>

      <div
        className={cn(
          "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full",
          isUser ? "bg-slate-200 text-slate-600 dark:text-slate-300" : "bg-indigo-600 text-white"
        )}
      >
        {isUser ? <User size={16} /> : <Sparkles size={16} />}
      </div>

      <div
        className={cn(
          "max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-6",
          isUser
            ? "rounded-tr-sm bg-indigo-600 text-white"
            : isError
            ? "rounded-tl-sm bg-red-50 text-red-700"
            : "rounded-tl-sm bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
        )}
      >
        {isError && (
          <div className="mb-1 flex items-center gap-1.5 text-xs font-medium">
            <AlertCircle size={14} />
            Failed to respond
          </div>
        )}
        <p className="whitespace-pre-wrap">{content}</p>
      </div>

    </div>
  );
}

export default Message;
