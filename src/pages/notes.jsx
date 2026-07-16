import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";

import NoteToolbar from "../components/notes/note-toolbar";
import NoteCard from "../components/notes/note-card";
import NoteEditor from "../components/notes/note-editor";
import Button from "../ui/button";
import Loader from "../ui/laoder";
import {
  fetchNotes,
  createNote,
  updateNote,
  deleteNote,
  generateNote,
} from "../services/note.service";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");

  const [activeNote, setActiveNote] = useState(null); // null = closed, {} = new
  const [isSaving, setIsSaving] = useState(false);

  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [generateTopic, setGenerateTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState("");

  useEffect(() => {
    fetchNotes()
      .then(setNotes)
      .catch(() => setNotes([]))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredNotes = notes.filter((note) => {
    const haystack = `${note.title || ""} ${note.subject || ""} ${note.content || ""}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  async function handleSave(payload) {
    setIsSaving(true);

    try {
      if (activeNote?.id) {
        const updated = await updateNote(activeNote.id, payload);
        setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
      } else {
        const created = await createNote(payload);
        setNotes((prev) => [created, ...prev]);
      }
      setActiveNote(null);
    } catch (err) {
      // Backend not wired up yet — surfaced inline rather than losing the draft.
      alert(err.message || "Couldn't save this note yet.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    setActiveNote(null);

    try {
      await deleteNote(id);
    } catch {
      // Optimistic removal already reflects in the UI.
    }
  }

  async function handleGenerate() {
    if (!generateTopic.trim()) return;

    setIsGenerating(true);
    setGenerateError("");

    try {
      const draft = await generateNote(generateTopic.trim());
      setIsGenerateOpen(false);
      setGenerateTopic("");
      setActiveNote(draft); // opens the editor pre-filled for review
    } catch (err) {
      setGenerateError(err.message || "Couldn't generate notes yet.");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="space-y-6">

      <NoteToolbar
        query={query}
        onQueryChange={setQuery}
        onNewNote={() => setActiveNote({})}
        onGenerateClick={() => setIsGenerateOpen(true)}
      />

      {isLoading && <Loader fullScreen label="Loading your notes..." />}

      {!isLoading && filteredNotes.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 py-20 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            {notes.length === 0 ? "No notes yet — create your first one." : "No notes match your search."}
          </p>
        </div>
      )}

      {!isLoading && filteredNotes.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onOpen={setActiveNote}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {activeNote && (
        <NoteEditor
          note={activeNote}
          onSave={handleSave}
          onClose={() => setActiveNote(null)}
          onDelete={handleDelete}
          isSaving={isSaving}
        />
      )}

      {isGenerateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="text-indigo-600" size={20} />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Generate Notes
                </h3>
              </div>
              <button
                onClick={() => setIsGenerateOpen(false)}
                className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Enter a topic and EDUBot will draft structured notes you can
              edit before saving.
            </p>

            <input
              autoFocus
              value={generateTopic}
              onChange={(e) => setGenerateTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              placeholder="e.g. Binary Search Trees"
              className="mt-4 w-full rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
            />

            {generateError && (
              <p className="mt-2 text-sm text-red-600">{generateError}</p>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsGenerateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleGenerate} isLoading={isGenerating}>
                Generate
              </Button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Notes;
