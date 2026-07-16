import { FileText, Trash2 } from "lucide-react";

import { Card } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { formatRelativeTime, truncateText } from "../../utils/helpers";

/**
 * <NoteCard note={{ id, title, content, subject, updatedAt }} onOpen={fn} onDelete={fn} />
 */
function NoteCard({ note, onOpen, onDelete }) {
  return (
    <Card
      hover
      className="group relative cursor-pointer"
      onClick={() => onOpen(note)}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
          <FileText size={18} />
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note.id);
          }}
          className="text-slate-400 dark:text-slate-500 opacity-0 transition hover:text-red-500 group-hover:opacity-100"
          aria-label="Delete note"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <h4 className="mt-4 line-clamp-1 font-semibold text-slate-900 dark:text-white">
        {note.title || "Untitled note"}
      </h4>

      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
        {truncateText(note.content || "No content yet.", 140)}
      </p>

      <div className="mt-5 flex items-center justify-between">
        {note.subject ? (
          <Badge size="sm" color="indigo">
            {note.subject}
          </Badge>
        ) : (
          <span />
        )}
        <span className="text-xs text-slate-400 dark:text-slate-500">
          {formatRelativeTime(note.updatedAt)}
        </span>
      </div>
    </Card>
  );
}

export default NoteCard;
