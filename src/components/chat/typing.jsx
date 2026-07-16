import { Sparkles } from "lucide-react";

/**
 * Shown in the message list while waiting on the AI's response.
 */
function Typing() {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
        <Sparkles size={16} />
      </div>

      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-slate-100 dark:bg-slate-700 px-4 py-4">
        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
      </div>
    </div>
  );
}

export default Typing;
