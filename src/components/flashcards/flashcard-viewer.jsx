import { useState } from "react";
import { X, RotateCw, Check, X as XIcon } from "lucide-react";

import Button from "../../ui/button";
import { cn } from "../../utils/cn";

/**
 * <FlashcardViewer deck={activeDeck} onFinish={fn} onClose={fn} />
 * onFinish is called with { knownIds, unknownIds } once every card has
 * been marked, so the parent can persist mastery and show a summary.
 */
function FlashcardViewer({ deck, onFinish, onClose }) {
  const cards = deck.cards || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownIds, setKnownIds] = useState([]);
  const [unknownIds, setUnknownIds] = useState([]);

  const card = cards[currentIndex];
  const progress = cards.length
    ? Math.round(((currentIndex + 1) / cards.length) * 100)
    : 0;
  const isLast = currentIndex === cards.length - 1;

  function goToNext(nextKnown, nextUnknown) {
    if (isLast) {
      onFinish({ knownIds: nextKnown, unknownIds: nextUnknown });
      return;
    }
    setCurrentIndex((i) => i + 1);
    setIsFlipped(false);
  }

  function markKnown() {
    const next = [...knownIds, card.id];
    setKnownIds(next);
    goToNext(next, unknownIds);
  }

  function markUnknown() {
    const next = [...unknownIds, card.id];
    setUnknownIds(next);
    goToNext(knownIds, next);
  }

  if (!card) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl bg-white dark:bg-slate-800 shadow-2xl">

        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">{deck.title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Card {currentIndex + 1} of {cards.length}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
            aria-label="Exit study session"
          >
            <X size={20} />
          </button>
        </div>

        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700">
          <div
            className="h-1.5 bg-pink-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-6 py-10">
          <button
            onClick={() => setIsFlipped((v) => !v)}
            className={cn(
              "flex h-64 w-full max-w-lg items-center justify-center rounded-2xl border-2 p-8 text-center transition",
              isFlipped
                ? "border-pink-300 bg-pink-50"
                : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-indigo-300"
            )}
          >
            <p className="text-xl font-medium leading-8 text-slate-900 dark:text-white">
              {isFlipped ? card.back : card.front}
            </p>
          </button>

          <button
            onClick={() => setIsFlipped((v) => !v)}
            className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600"
          >
            <RotateCw size={14} />
            {isFlipped ? "Show front" : "Show answer"}
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 border-t border-slate-200 dark:border-slate-700 px-6 py-4">
          <Button variant="danger" icon={XIcon} onClick={markUnknown}>
            Still Learning
          </Button>
          <Button icon={Check} onClick={markKnown}>
            Got It
          </Button>
        </div>

      </div>
    </div>
  );
}

export default FlashcardViewer;
