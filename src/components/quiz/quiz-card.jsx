import { Brain, Trash2, HelpCircle, Pencil } from "lucide-react";

import { Card } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { formatRelativeTime } from "../../utils/helpers";
import { getDifficultyMeta, getScoreColor } from "../../constants/quiz";

/**
 * <QuizCard quiz={{ id, title, subject, difficulty, questions, bestScore, lastAttemptAt }}
 *   onStart={fn} onEdit={fn} onDelete={fn} />
 */
function QuizCard({ quiz, onStart, onEdit, onDelete }) {
  const difficulty = getDifficultyMeta(quiz.difficulty);
  const questionCount = quiz.questions?.length || 0;

  return (
    <Card
      hover
      className="group relative cursor-pointer"
      onClick={() => onStart(quiz)}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
          <Brain size={18} />
        </div>

        <div className="flex items-center gap-3 opacity-0 transition group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(quiz);
            }}
            className="text-slate-400 dark:text-slate-500 hover:text-indigo-600"
            aria-label="Edit quiz"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(quiz.id);
            }}
            className="text-slate-400 dark:text-slate-500 hover:text-red-500"
            aria-label="Delete quiz"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <h4 className="mt-4 line-clamp-1 font-semibold text-slate-900 dark:text-white">
        {quiz.title || "Untitled quiz"}
      </h4>

      <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
        <HelpCircle size={14} />
        <span>
          {questionCount} question{questionCount === 1 ? "" : "s"}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {quiz.subject && (
            <Badge size="sm" color="indigo">
              {quiz.subject}
            </Badge>
          )}
          <Badge size="sm" color={difficulty.color}>
            {difficulty.label}
          </Badge>
        </div>

        {typeof quiz.bestScore === "number" ? (
          <Badge size="sm" color={getScoreColor(quiz.bestScore)}>
            Best {quiz.bestScore}%
          </Badge>
        ) : (
          <span className="text-xs text-slate-400 dark:text-slate-500">Not attempted</span>
        )}
      </div>

      {quiz.lastAttemptAt && (
        <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
          Last attempt {formatRelativeTime(quiz.lastAttemptAt)}
        </p>
      )}
    </Card>
  );
}

export default QuizCard;
