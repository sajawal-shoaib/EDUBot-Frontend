import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Check } from "lucide-react";

import Button from "../../ui/button";
import { cn } from "../../utils/cn";

/**
 * <QuizPlayer quiz={activePlayQuiz} onSubmit={fn} onClose={fn} />
 * onSubmit is called with an array of selected option indices, one per question
 * (null for any question left unanswered).
 */
function QuizPlayer({ quiz, onSubmit, onClose }) {
  const questions = quiz.questions || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(() => questions.map(() => null));

  const question = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;
  const answeredCount = answers.filter((a) => a !== null).length;
  const progress = questions.length
    ? Math.round(((currentIndex + 1) / questions.length) * 100)
    : 0;

  function selectOption(optionIndex) {
    setAnswers((prev) =>
      prev.map((a, i) => (i === currentIndex ? optionIndex : a))
    );
  }

  function goNext() {
    if (!isLast) setCurrentIndex((i) => i + 1);
  }

  function goPrev() {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  }

  function handleSubmit() {
    onSubmit(answers);
  }

  if (!question) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl bg-white dark:bg-slate-800 shadow-2xl">

        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">{quiz.title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Question {currentIndex + 1} of {questions.length}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
            aria-label="Exit quiz"
          >
            <X size={20} />
          </button>
        </div>

        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700">
          <div
            className="h-1.5 bg-indigo-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <p className="text-lg font-medium leading-7 text-slate-900 dark:text-white">
            {question.question}
          </p>

          <div className="mt-5 space-y-3">
            {question.options.map((option, optionIndex) => {
              const isSelected = answers[currentIndex] === optionIndex;

              return (
                <button
                  key={optionIndex}
                  onClick={() => selectOption(optionIndex)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition",
                    isSelected
                      ? "border-indigo-400 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                      isSelected
                        ? "border-indigo-500 bg-indigo-600 text-white"
                        : "border-slate-300 dark:border-slate-600 text-slate-400 dark:text-slate-500"
                    )}
                  >
                    {isSelected ? <Check size={14} /> : String.fromCharCode(65 + optionIndex)}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 px-6 py-4">
          <button
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-1 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <p className="text-xs text-slate-400 dark:text-slate-500">
            {answeredCount} of {questions.length} answered
          </p>

          {isLast ? (
            <Button onClick={handleSubmit}>Submit Quiz</Button>
          ) : (
            <Button variant="outline" onClick={goNext}>
              Next
              <ChevronRight size={16} />
            </Button>
          )}
        </div>

      </div>
    </div>
  );
}

export default QuizPlayer;
