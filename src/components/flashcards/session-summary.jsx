import { X, RotateCcw, CheckCircle2, XCircle } from "lucide-react";

import Button from "../../ui/button";
import { Badge } from "../../ui/badge";
import { calculatePercentage } from "../../utils/helpers";
import { getMasteryColor } from "../../constants/flashcards";

/**
 * <SessionSummary deck={deck} knownIds={[]} unknownIds={[]} onRestudy={fn} onClose={fn} />
 */
function SessionSummary({ deck, knownIds, unknownIds, onRestudy, onClose }) {
  const total = deck.cards?.length || 0;
  const mastery = calculatePercentage(knownIds.length, total);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 shadow-2xl">

        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <h3 className="font-semibold text-slate-900 dark:text-white">Session Complete</h3>
          <button
            onClick={onClose}
            className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
            aria-label="Close summary"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-3 px-6 py-8">
          <Badge color={getMasteryColor(mastery)} className="text-2xl">
            {mastery}%
          </Badge>
          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            You reviewed all {total} cards in{" "}
            <span className="font-medium text-slate-700 dark:text-slate-200">{deck.title}</span>.
          </p>

          <div className="mt-2 flex w-full gap-3">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3">
              <CheckCircle2 className="text-emerald-500" size={18} />
              <div>
                <p className="text-sm font-semibold text-emerald-700">
                  {knownIds.length}
                </p>
                <p className="text-xs text-emerald-600">Got it</p>
              </div>
            </div>

            <div className="flex flex-1 items-center gap-2 rounded-xl bg-red-50 px-4 py-3">
              <XCircle className="text-red-500" size={18} />
              <div>
                <p className="text-sm font-semibold text-red-700">
                  {unknownIds.length}
                </p>
                <p className="text-xs text-red-600">Still learning</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-700 px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Back to Decks
          </Button>
          <Button icon={RotateCcw} onClick={onRestudy}>
            Study Again
          </Button>
        </div>

      </div>
    </div>
  );
}

export default SessionSummary;
