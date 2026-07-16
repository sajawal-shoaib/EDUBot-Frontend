import { useState, useEffect } from "react";
import { X, Trash2, Plus } from "lucide-react";

import Button from "../../ui/button";
import FlashcardRow from "./flashcard-row";
import { blankFlashcard } from "../../constants/flashcards";
import { generateId } from "../../utils/helpers";

/**
 * <DeckBuilder deck={activeBuilder} onSave={fn} onClose={fn} onDelete={fn} isSaving={false} />
 * Pass deck={{}} for a new deck, deck={existingDeck} to edit, or an AI draft to review.
 */
function DeckBuilder({ deck, onSave, onClose, onDelete, isSaving = false }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [cards, setCards] = useState([]);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setTitle(deck?.title || "");
    setSubject(deck?.subject || "");
    setCards(
      deck?.cards?.length
        ? deck.cards.map((c) => ({ ...c, id: c.id || generateId("c") }))
        : [blankFlashcard(generateId("c"))]
    );
    setFormError("");
  }, [deck]);

  function updateCard(index, updated) {
    setCards((prev) => prev.map((c, i) => (i === index ? updated : c)));
  }

  function addCard() {
    setCards((prev) => [...prev, blankFlashcard(generateId("c"))]);
  }

  function removeCard(index) {
    setCards((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSave() {
    if (!title.trim()) {
      setFormError("Give your deck a title.");
      return;
    }

    const incomplete = cards.some((c) => !c.front.trim() || !c.back.trim());
    if (incomplete) {
      setFormError("Fill in both sides of every card.");
      return;
    }

    setFormError("");
    onSave({ title: title.trim(), subject: subject.trim(), cards });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl bg-white dark:bg-slate-800 shadow-2xl">

        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Deck title"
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
            placeholder="Subject (e.g. Spanish Vocabulary)"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
          />
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
          {cards.map((card, index) => (
            <FlashcardRow
              key={card.id}
              index={index}
              card={card}
              onChange={(updated) => updateCard(index, updated)}
              onRemove={() => removeCard(index)}
              canRemove={cards.length > 1}
            />
          ))}

          <button
            onClick={addCard}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 py-3 text-sm font-medium text-slate-500 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600"
          >
            <Plus size={16} />
            Add card
          </button>
        </div>

        {formError && <p className="px-6 text-sm text-red-600">{formError}</p>}

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 px-6 py-4">
          {deck?.id ? (
            <button
              onClick={() => onDelete(deck.id)}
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
              Save Deck
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default DeckBuilder;
