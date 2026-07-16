import { Trash2, Pencil, Calendar } from "lucide-react";

import { Badge } from "../../ui/badge";
import { cn } from "../../utils/cn";
import { formatDate } from "../../utils/helpers";
import { getPriorityMeta } from "../../constants/planner";

/**
 * <TaskCard task={{ id, title, subject, dueDate, priority, isDone }}
 *   onToggle={fn} onEdit={fn} onDelete={fn} />
 */
function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const priority = getPriorityMeta(task.priority);
  const isOverdue =
    !task.isDone && task.dueDate && new Date(task.dueDate) < new Date();

  return (
    <div
      className={cn(
        "group flex items-start gap-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 transition",
        task.isDone && "opacity-60"
      )}
    >
      <button
        onClick={() => onToggle(task)}
        className={cn(
          "mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition",
          task.isDone
            ? "border-emerald-500 bg-emerald-500 text-white"
            : "border-slate-300 dark:border-slate-600 hover:border-indigo-400"
        )}
        aria-label={task.isDone ? "Mark as not done" : "Mark as done"}
      >
        {task.isDone && (
          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor">
            <path d="M6.5 11.5 3 8l1-1 2.5 2.5L12 4l1 1z" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-sm font-medium text-slate-900 dark:text-white",
            task.isDone && "line-through"
          )}
        >
          {task.title}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          {task.subject && (
            <Badge size="sm" color="indigo">
              {task.subject}
            </Badge>
          )}
          <Badge size="sm" color={priority.color}>
            {priority.label} priority
          </Badge>
          {task.dueDate && (
            <span
              className={cn(
                "flex items-center gap-1 text-xs",
                isOverdue ? "font-medium text-red-500" : "text-slate-400 dark:text-slate-500"
              )}
            >
              <Calendar size={12} />
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 opacity-0 transition group-hover:opacity-100">
        <button
          onClick={() => onEdit(task)}
          className="text-slate-400 dark:text-slate-500 hover:text-indigo-600"
          aria-label="Edit task"
        >
          <Pencil size={16} />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-slate-400 dark:text-slate-500 hover:text-red-500"
          aria-label="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
