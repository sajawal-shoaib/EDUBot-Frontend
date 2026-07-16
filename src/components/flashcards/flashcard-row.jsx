import { Trash2 } from "lucide-react";

/**
 * <FlashcardRow index={0} card={{ id, front, back }} onChange={fn} onRemove={fn} canRemove />
 */
function FlashcardRow({ index, card, onChange, onRemove, canRemove }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
      <span className="mt-2 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-pink-100 text-xs font-semibold text-pink-600">
        {index + 1}
      </span>

      <div className="grid flex-1 gap-3 sm:grid-cols-2">
        <input
          value={card.front}
          onChange={(e) => onChange({ ...card, front: e.target.value })}
          placeholder="Front (question / term)"
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
        />
        <input
          value={card.back}
          onChange={(e) => onChange({ ...card, back: e.target.value })}
          placeholder="Back (answer / definition)"
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
        />
      </div>

      {canRemove && (
        <button
          onClick={onRemove}
          className="mt-2 flex-shrink-0 text-slate-400 dark:text-slate-500 hover:text-red-500"
          aria-label="Remove card"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
}

export default FlashcardRow;
