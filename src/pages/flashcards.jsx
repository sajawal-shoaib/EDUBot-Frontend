import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";

import FlashcardToolbar from "../components/flashcards/flashcard-toolbar";
import DeckCard from "../components/flashcards/deck-card";
import DeckBuilder from "../components/flashcards/deck-builder";
import FlashcardViewer from "../components/flashcards/flashcard-viewer";
import SessionSummary from "../components/flashcards/session-summary";
import Button from "../ui/button";
import Loader from "../ui/laoder";
import {
  fetchDecks,
  createDeck,
  updateDeck,
  deleteDeck,
  generateDeck,
  recordDeckSession,
} from "../services/flashcard.service";

function Flashcards() {
  const [decks, setDecks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");

  const [activeBuilder, setActiveBuilder] = useState(null); // null = closed, {} = new
  const [isSaving, setIsSaving] = useState(false);

  const [activeStudyDeck, setActiveStudyDeck] = useState(null);
  const [activeSummary, setActiveSummary] = useState(null); // { deck, knownIds, unknownIds }

  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [generateTopic, setGenerateTopic] = useState("");
  const [generateCount, setGenerateCount] = useState(10);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState("");

  useEffect(() => {
    fetchDecks()
      .then(setDecks)
      .catch(() => setDecks([]))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredDecks = decks.filter((deck) => {
    const haystack = `${deck.title || ""} ${deck.subject || ""}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  async function handleSave(payload) {
    setIsSaving(true);

    try {
      if (activeBuilder?.id) {
        const updated = await updateDeck(activeBuilder.id, payload);
        setDecks((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
      } else {
        const created = await createDeck(payload);
        setDecks((prev) => [created, ...prev]);
      }
      setActiveBuilder(null);
    } catch (err) {
      alert(err.message || "Couldn't save this deck yet.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(id) {
    setDecks((prev) => prev.filter((d) => d.id !== id));
    setActiveBuilder(null);

    try {
      await deleteDeck(id);
    } catch {
      // Optimistic removal already reflects in the UI.
    }
  }

  async function handleGenerate() {
    if (!generateTopic.trim()) return;

    setIsGenerating(true);
    setGenerateError("");

    try {
      const draft = await generateDeck({
        topic: generateTopic.trim(),
        count: generateCount,
      });
      setIsGenerateOpen(false);
      setGenerateTopic("");
      setActiveBuilder(draft); // opens the builder pre-filled for review
    } catch (err) {
      setGenerateError(err.message || "Couldn't generate a deck yet.");
    } finally {
      setIsGenerating(false);
    }
  }

  function handleStudy(deck) {
    if (!deck.cards?.length) {
      alert("This deck doesn't have any cards yet — edit it to add some.");
      return;
    }
    setActiveStudyDeck(deck);
  }

  async function handleFinishSession({ knownIds, unknownIds }) {
    const deck = activeStudyDeck;

    setActiveStudyDeck(null);
    setActiveSummary({ deck, knownIds, unknownIds });

    setDecks((prev) =>
      prev.map((d) =>
        d.id === deck.id
          ? {
              ...d,
              masteredCount: knownIds.length,
              lastStudiedAt: new Date().toISOString(),
            }
          : d
      )
    );

    try {
      await recordDeckSession(deck.id, { knownIds, unknownIds });
    } catch {
      // Local mastery already reflects in the UI.
    }
  }

  return (
    <div className="space-y-6">

      <FlashcardToolbar
        query={query}
        onQueryChange={setQuery}
        onNewDeck={() => setActiveBuilder({})}
        onGenerateClick={() => setIsGenerateOpen(true)}
      />

      {isLoading && <Loader fullScreen label="Loading your decks..." />}

      {!isLoading && filteredDecks.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 py-20 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            {decks.length === 0
              ? "No decks yet — create your first one."
              : "No decks match your search."}
          </p>
        </div>
      )}

      {!isLoading && filteredDecks.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredDecks.map((deck) => (
            <DeckCard
              key={deck.id}
              deck={deck}
              onStudy={handleStudy}
              onEdit={setActiveBuilder}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {activeBuilder && (
        <DeckBuilder
          deck={activeBuilder}
          onSave={handleSave}
          onClose={() => setActiveBuilder(null)}
          onDelete={handleDelete}
          isSaving={isSaving}
        />
      )}

      {activeStudyDeck && (
        <FlashcardViewer
          deck={activeStudyDeck}
          onFinish={handleFinishSession}
          onClose={() => setActiveStudyDeck(null)}
        />
      )}

      {activeSummary && (
        <SessionSummary
          deck={activeSummary.deck}
          knownIds={activeSummary.knownIds}
          unknownIds={activeSummary.unknownIds}
          onRestudy={() => {
            setActiveStudyDeck(activeSummary.deck);
            setActiveSummary(null);
          }}
          onClose={() => setActiveSummary(null)}
        />
      )}

      {isGenerateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="text-indigo-600" size={20} />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Generate Deck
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
              Enter a topic and EDUBot will draft flashcards you can edit
              before saving.
            </p>

            <input
              autoFocus
              value={generateTopic}
              onChange={(e) => setGenerateTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              placeholder="e.g. Spanish Vocabulary"
              className="mt-4 w-full rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
            />

            <select
              value={generateCount}
              onChange={(e) => setGenerateCount(Number(e.target.value))}
              className="mt-3 w-full rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
            >
              {[10, 15, 20, 25].map((count) => (
                <option key={count} value={count}>
                  {count} cards
                </option>
              ))}
            </select>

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

export default Flashcards;
