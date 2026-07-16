import { Layers3, Trash2, Pencil } from "lucide-react";

import { Card } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { formatRelativeTime, calculatePercentage } from "../../utils/helpers";
import { getMasteryColor } from "../../constants/flashcards";

/**
 * <DeckCard deck={{ id, title, subject, cards, masteredCount, updatedAt }}
 *   onStudy={fn} onEdit={fn} onDelete={fn} />
 */
function DeckCard({ deck, onStudy, onEdit, onDelete }) {
  const cardCount = deck.cards?.length || 0;
  const mastery = calculatePercentage(deck.masteredCount || 0, cardCount);

  return (
    <Card
      hover
      className="group relative cursor-pointer"
      onClick={() => onStudy(deck)}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
          <Layers3 size={18} />
        </div>

        <div className="flex items-center gap-3 opacity-0 transition group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(deck);
            }}
            className="text-slate-400 dark:text-slate-500 hover:text-indigo-600"
            aria-label="Edit deck"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(deck.id);
            }}
            className="text-slate-400 dark:text-slate-500 hover:text-red-500"
            aria-label="Delete deck"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <h4 className="mt-4 line-clamp-1 font-semibold text-slate-900 dark:text-white">
        {deck.title || "Untitled deck"}
      </h4>

      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        {cardCount} card{cardCount === 1 ? "" : "s"}
      </p>

      <div className="mt-5 flex items-center justify-between">
        {deck.subject ? (
          <Badge size="sm" color="indigo">
            {deck.subject}
          </Badge>
        ) : (
          <span />
        )}

        {cardCount > 0 ? (
          <Badge size="sm" color={getMasteryColor(mastery)}>
            {mastery}% mastered
          </Badge>
        ) : (
          <span className="text-xs text-slate-400 dark:text-slate-500">No cards yet</span>
        )}
      </div>

      {deck.updatedAt && (
        <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
          Updated {formatRelativeTime(deck.updatedAt)}
        </p>
      )}
    </Card>
  );
}

export default DeckCard;
