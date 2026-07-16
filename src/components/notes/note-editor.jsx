import { useState, useEffect } from "react";
import { X, Trash2 } from "lucide-react";

import Button from "../../ui/button";

/**
 * <NoteEditor note={activeNote} onSave={fn} onClose={fn} onDelete={fn} isSaving={false} />
 * Pass note={{}} for a new note, or note={existingNote} to edit one.
 */
function NoteEditor({ note, onSave, onClose, onDelete, isSaving = false }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    setTitle(note?.title || "");
    setSubject(note?.subject || "");
    setContent(note?.content || "");
  }, [note]);

  function handleSave() {
    onSave({
      title: title.trim() || "Untitled note",
      subject: subject.trim(),
      content,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl bg-white dark:bg-slate-800 shadow-2xl">

        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title"
            className="w-full bg-transparent text-lg font-semibold text-slate-900 dark:text-white outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          <button
            onClick={onClose}
            className="flex-shrink-0 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
            aria-label="Close editor"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 pt-4">
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g. JavaScript)"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
          />
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your notes here..."
            className="h-full min-h-[240px] w-full resize-none bg-transparent text-sm leading-7 text-slate-700 dark:text-slate-200 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 px-6 py-4">
          {note?.id ? (
            <button
              onClick={() => onDelete(note.id)}
              className="flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-600"
            >
              <Trash2 size={16} />
              Delete
            </button>
          ) : (
            <span />
          )}

          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} isLoading={isSaving}>
              Save Note
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default NoteEditor;
