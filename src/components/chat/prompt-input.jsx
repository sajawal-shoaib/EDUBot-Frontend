import { useRef, useState } from "react";
import { Send } from "lucide-react";

const MAX_HEIGHT = 160;

/**
 * <PromptInput onSend={(text) => ...} isSending={false} />
 * Enter to send, Shift+Enter for a new line. Auto-grows up to MAX_HEIGHT.
 */
function PromptInput({ onSend, isSending = false, placeholder = "Ask EDUBot anything..." }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);

  function resize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, MAX_HEIGHT)}px`;
  }

  function handleChange(e) {
    setValue(e.target.value);
    resize();
  }

  function handleSubmit() {
    const trimmed = value.trim();
    if (!trimmed || isSending) return;

    onSend(trimmed);
    setValue("");

    requestAnimationFrame(() => {
      if (textareaRef.current) textareaRef.current.style.height = "auto";
    });
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  return (
    <div className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4">
      <div className="flex items-end gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 px-4 py-3 focus-within:border-indigo-400 dark:focus-within:border-indigo-400">

        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          className="max-h-40 flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />

        <button
          onClick={handleSubmit}
          disabled={!value.trim() || isSending}
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send message"
        >
          <Send size={16} />
        </button>

      </div>

      <p className="mt-2 text-center text-xs text-slate-400 dark:text-slate-500">
        EDUBot can make mistakes. Verify important information.
      </p>
    </div>
  );
}

export default PromptInput;
