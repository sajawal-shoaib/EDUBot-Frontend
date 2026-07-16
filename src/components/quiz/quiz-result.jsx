import { X, CheckCircle2, XCircle, RotateCcw } from "lucide-react";

import Button from "../../ui/button";
import { Badge } from "../../ui/badge";
import { cn } from "../../utils/cn";
import { getScoreColor } from "../../constants/quiz";

/**
 * <QuizResult quiz={quiz} answers={answers} onRetake={fn} onClose={fn} />
 * answers is an array of selected option indices (or null), one per question.
 */
function QuizResult({ quiz, answers, onRetake, onClose }) {
  const questions = quiz.questions || [];
  const correctCount = questions.reduce(
    (count, q, i) => count + (answers[i] === q.correctIndex ? 1 : 0),
    0
  );
  const score = questions.length
    ? Math.round((correctCount / questions.length) * 100)
    : 0;
  const scoreColor = getScoreColor(score);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl bg-white dark:bg-slate-800 shadow-2xl">

        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <h3 className="font-semibold text-slate-900 dark:text-white">Quiz Results</h3>
          <button
            onClick={onClose}
            className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
            aria-label="Close results"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-3 border-b border-slate-100 dark:border-slate-700 px-6 py-8">
          <Badge color={scoreColor} className="text-2xl">
            {score}%
          </Badge>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            You got {correctCount} out of {questions.length} questions right
            on <span className="font-medium text-slate-700 dark:text-slate-200">{quiz.title}</span>.
          </p>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
          {questions.map((q, i) => {
            const selected = answers[i];
            const isCorrect = selected === q.correctIndex;

            return (
              <div key={q.id || i} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 flex-shrink-0 text-emerald-500" size={18} />
                  ) : (
                    <XCircle className="mt-0.5 flex-shrink-0 text-red-500" size={18} />
                  )}
                  <div className="w-full">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {i + 1}. {q.question}
                    </p>

                    <div className="mt-2 space-y-1.5">
                      {q.options.map((option, optionIndex) => {
                        const isThisCorrect = optionIndex === q.correctIndex;
                        const isThisSelected = optionIndex === selected;

                        return (
                          <p
                            key={optionIndex}
                            className={cn(
                              "rounded-lg px-3 py-1.5 text-xs",
                              isThisCorrect &&
                                "bg-emerald-50 font-medium text-emerald-700",
                              isThisSelected &&
                                !isThisCorrect &&
                                "bg-red-50 font-medium text-red-600",
                              !isThisCorrect && !isThisSelected && "text-slate-500 dark:text-slate-400"
                            )}
                          >
                            {option}
                            {isThisCorrect && " — correct answer"}
                            {isThisSelected && !isThisCorrect && " — your answer"}
                          </p>
                        );
                      })}
                      {selected === null && (
                        <p className="text-xs italic text-slate-400 dark:text-slate-500">
                          You left this question unanswered.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-700 px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Back to Quizzes
          </Button>
          <Button icon={RotateCcw} onClick={onRetake}>
            Retake Quiz
          </Button>
        </div>

      </div>
    </div>
  );
}

export default QuizResult;
