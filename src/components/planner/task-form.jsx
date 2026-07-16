import { useState, useEffect } from "react";
import { X, Trash2 } from "lucide-react";

import Button from "../../ui/button";
import { PRIORITIES } from "../../constants/planner";

/**
 * <TaskForm task={activeTask} onSave={fn} onClose={fn} onDelete={fn} isSaving={false} />
 * Pass task={{}} for a new task, or task={existingTask} to edit one.
 */
function TaskForm({ task, onSave, onClose, onDelete, isSaving = false }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setTitle(task?.title || "");
    setSubject(task?.subject || "");
    setDueDate(task?.dueDate ? task.dueDate.slice(0, 10) : "");
    setPriority(task?.priority || "medium");
    setFormError("");
  }, [task]);

  function handleSave() {
    if (!title.trim()) {
      setFormError("Give your task a title.");
      return;
    }

    onSave({
      title: title.trim(),
      subject: subject.trim(),
      dueDate: dueDate || null,
      priority,
      isDone: task?.isDone || false,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 shadow-2xl">

        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            {task?.id ? "Edit Task" : "New Task"}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title (e.g. Finish algorithms assignment)"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
          />

          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (optional)"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
                Due date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-sm outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
              >
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {formError && <p className="text-sm text-red-600">{formError}</p>}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 px-6 py-4">
          {task?.id ? (
            <button
              onClick={() => onDelete(task.id)}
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
              Save Task
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default TaskForm;
