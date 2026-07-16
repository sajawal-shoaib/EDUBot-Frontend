import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";

import QuizToolbar from "../components/quiz/quiz-toolbar";
import QuizCard from "../components/quiz/quiz-card";
import QuizBuilder from "../components/quiz/quiz-builder";
import QuizPlayer from "../components/quiz/quiz-player";
import QuizResult from "../components/quiz/quiz-result";
import Button from "../ui/button";
import Loader from "../ui/laoder";
import { DIFFICULTIES } from "../constants/quiz";
import {
  fetchQuizzes,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  generateQuiz,
  submitQuizAttempt,
} from "../services/quiz.service";

function Quiz() {
  const [quizzes, setQuizzes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");

  const [activeBuilder, setActiveBuilder] = useState(null); // null = closed, {} = new
  const [isSaving, setIsSaving] = useState(false);

  const [activePlayQuiz, setActivePlayQuiz] = useState(null);
  const [activeResult, setActiveResult] = useState(null); // { quiz, answers }

  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [generateTopic, setGenerateTopic] = useState("");
  const [generateDifficulty, setGenerateDifficulty] = useState("medium");
  const [generateCount, setGenerateCount] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState("");

  useEffect(() => {
    fetchQuizzes()
      .then(setQuizzes)
      .catch(() => setQuizzes([]))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredQuizzes = quizzes.filter((quiz) => {
    const haystack = `${quiz.title || ""} ${quiz.subject || ""}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  async function handleSave(payload) {
    setIsSaving(true);

    try {
      if (activeBuilder?.id) {
        const updated = await updateQuiz(activeBuilder.id, payload);
        setQuizzes((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
      } else {
        const created = await createQuiz(payload);
        setQuizzes((prev) => [created, ...prev]);
      }
      setActiveBuilder(null);
    } catch (err) {
      // Backend not wired up yet — surfaced inline rather than losing the draft.
      alert(err.message || "Couldn't save this quiz yet.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(id) {
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
    setActiveBuilder(null);

    try {
      await deleteQuiz(id);
    } catch {
      // Optimistic removal already reflects in the UI.
    }
  }

  async function handleGenerate() {
    if (!generateTopic.trim()) return;

    setIsGenerating(true);
    setGenerateError("");

    try {
      const draft = await generateQuiz({
        topic: generateTopic.trim(),
        difficulty: generateDifficulty,
        count: generateCount,
      });
      setIsGenerateOpen(false);
      setGenerateTopic("");
      setActiveBuilder(draft); // opens the builder pre-filled for review
    } catch (err) {
      setGenerateError(err.message || "Couldn't generate a quiz yet.");
    } finally {
      setIsGenerating(false);
    }
  }

  function handleStart(quiz) {
    if (!quiz.questions?.length) {
      alert("This quiz doesn't have any questions yet — edit it to add some.");
      return;
    }
    setActivePlayQuiz(quiz);
  }

  async function handleSubmitAttempt(answers) {
    const quiz = activePlayQuiz;
    const correctCount = quiz.questions.reduce(
      (count, q, i) => count + (answers[i] === q.correctIndex ? 1 : 0),
      0
    );
    const score = Math.round((correctCount / quiz.questions.length) * 100);

    setActivePlayQuiz(null);
    setActiveResult({ quiz, answers });

    setQuizzes((prev) =>
      prev.map((q) =>
        q.id === quiz.id
          ? {
              ...q,
              lastScore: score,
              lastAttemptAt: new Date().toISOString(),
              bestScore: Math.max(score, q.bestScore ?? 0),
            }
          : q
      )
    );

    try {
      await submitQuizAttempt(quiz.id, answers);
    } catch {
      // Local score already reflects in the UI.
    }
  }

  return (
    <div className="space-y-6">

      <QuizToolbar
        query={query}
        onQueryChange={setQuery}
        onNewQuiz={() => setActiveBuilder({})}
        onGenerateClick={() => setIsGenerateOpen(true)}
      />

      {isLoading && <Loader fullScreen label="Loading your quizzes..." />}

      {!isLoading && filteredQuizzes.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 py-20 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            {quizzes.length === 0
              ? "No quizzes yet — create your first one."
              : "No quizzes match your search."}
          </p>
        </div>
      )}

      {!isLoading && filteredQuizzes.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredQuizzes.map((quiz) => (
            <QuizCard
              key={quiz.id}
              quiz={quiz}
              onStart={handleStart}
              onEdit={setActiveBuilder}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {activeBuilder && (
        <QuizBuilder
          quiz={activeBuilder}
          onSave={handleSave}
          onClose={() => setActiveBuilder(null)}
          onDelete={handleDelete}
          isSaving={isSaving}
        />
      )}

      {activePlayQuiz && (
        <QuizPlayer
          quiz={activePlayQuiz}
          onSubmit={handleSubmitAttempt}
          onClose={() => setActivePlayQuiz(null)}
        />
      )}

      {activeResult && (
        <QuizResult
          quiz={activeResult.quiz}
          answers={activeResult.answers}
          onRetake={() => {
            setActivePlayQuiz(activeResult.quiz);
            setActiveResult(null);
          }}
          onClose={() => setActiveResult(null)}
        />
      )}

      {isGenerateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="text-indigo-600" size={20} />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Generate Quiz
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
              Enter a topic and EDUBot will draft quiz questions you can edit
              before saving.
            </p>

            <input
              autoFocus
              value={generateTopic}
              onChange={(e) => setGenerateTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              placeholder="e.g. Binary Search Trees"
              className="mt-4 w-full rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
            />

            <div className="mt-3 flex gap-3">
              <select
                value={generateDifficulty}
                onChange={(e) => setGenerateDifficulty(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>

              <select
                value={generateCount}
                onChange={(e) => setGenerateCount(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
              >
                {[5, 10, 15, 20].map((count) => (
                  <option key={count} value={count}>
                    {count} questions
                  </option>
                ))}
              </select>
            </div>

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

export default Quiz;
