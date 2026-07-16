import { useState, useEffect } from "react";
import { X, Trash2, Plus } from "lucide-react";

import Button from "../../ui/button";
import QuestionEditor from "./question-editor";
import { DIFFICULTIES, blankQuestion } from "../../constants/quiz";
import { generateId } from "../../utils/helpers";

/**
 * <QuizBuilder quiz={activeBuilder} onSave={fn} onClose={fn} onDelete={fn} isSaving={false} />
 * Pass quiz={{}} for a new quiz, quiz={existingQuiz} to edit, or an AI draft to review.
 */
function QuizBuilder({ quiz, onSave, onClose, onDelete, isSaving = false }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [questions, setQuestions] = useState([]);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setTitle(quiz?.title || "");
    setSubject(quiz?.subject || "");
    setDifficulty(quiz?.difficulty || "medium");
    setQuestions(
      quiz?.questions?.length
        ? quiz.questions.map((q) => ({ ...q, id: q.id || generateId("q") }))
        : [blankQuestion(generateId("q"))]
    );
    setFormError("");
  }, [quiz]);

  function updateQuestion(index, updated) {
    setQuestions((prev) => prev.map((q, i) => (i === index ? updated : q)));
  }

  function addQuestion() {
    setQuestions((prev) => [...prev, blankQuestion(generateId("q"))]);
  }

  function removeQuestion(index) {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSave() {
    if (!title.trim()) {
      setFormError("Give your quiz a title.");
      return;
    }

    const incomplete = questions.some(
      (q) => !q.question.trim() || q.options.some((opt) => !opt.trim())
    );

    if (incomplete) {
      setFormError("Fill in every question and all four options.");
      return;
    }

    setFormError("");
    onSave({
      title: title.trim(),
      subject: subject.trim(),
      difficulty,
      questions,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl bg-white dark:bg-slate-800 shadow-2xl">

        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Quiz title"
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

        <div className="flex flex-col gap-3 px-6 pt-4 sm:flex-row">
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g. JavaScript)"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400 sm:flex-1"
          />

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400 sm:w-40"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
          {questions.map((question, index) => (
            <QuestionEditor
              key={question.id}
              index={index}
              question={question}
              onChange={(updated) => updateQuestion(index, updated)}
              onRemove={() => removeQuestion(index)}
              canRemove={questions.length > 1}
            />
          ))}

          <button
            onClick={addQuestion}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 py-3 text-sm font-medium text-slate-500 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600"
          >
            <Plus size={16} />
            Add question
          </button>
        </div>

        {formError && (
          <p className="px-6 text-sm text-red-600">{formError}</p>
        )}

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 px-6 py-4">
          {quiz?.id ? (
            <button
              onClick={() => onDelete(quiz.id)}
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
              Save Quiz
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default QuizBuilder;
