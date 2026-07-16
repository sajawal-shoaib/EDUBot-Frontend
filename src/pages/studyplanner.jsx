import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import TaskCard from "../components/planner/task-card";
import TaskForm from "../components/planner/task-form";
import Button from "../ui/button";
import Loader from "../ui/laoder";
import {
  fetchPlannerTasks,
  createPlannerTask,
  updatePlannerTask,
  togglePlannerTask,
  deletePlannerTask,
} from "../services/planner.service";

function groupTasks(tasks) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const groups = { Overdue: [], Today: [], Upcoming: [], "No Due Date": [], Completed: [] };

  for (const task of tasks) {
    if (task.isDone) {
      groups.Completed.push(task);
      continue;
    }
    if (!task.dueDate) {
      groups["No Due Date"].push(task);
      continue;
    }

    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);

    if (due < today) groups.Overdue.push(task);
    else if (due.getTime() === today.getTime()) groups.Today.push(task);
    else groups.Upcoming.push(task);
  }

  return groups;
}

function StudyPlanner() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTask, setActiveTask] = useState(null); // null = closed, {} = new
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchPlannerTasks()
      .then(setTasks)
      .catch(() => setTasks([]))
      .finally(() => setIsLoading(false));
  }, []);

  async function handleSave(payload) {
    setIsSaving(true);

    try {
      if (activeTask?.id) {
        const updated = await updatePlannerTask(activeTask.id, payload);
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      } else {
        const created = await createPlannerTask(payload);
        setTasks((prev) => [created, ...prev]);
      }
      setActiveTask(null);
    } catch (err) {
      alert(err.message || "Couldn't save this task yet.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggle(task) {
    const nextDone = !task.isDone;
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, isDone: nextDone } : t))
    );

    try {
      await togglePlannerTask(task.id, nextDone);
    } catch {
      // Optimistic update already reflects in the UI.
    }
  }

  async function handleDelete(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setActiveTask(null);

    try {
      await deletePlannerTask(id);
    } catch {
      // Optimistic removal already reflects in the UI.
    }
  }

  const groups = groupTasks(tasks);
  const hasTasks = tasks.length > 0;

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Study Planner</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Keep track of assignments, deadlines, and study goals.
          </p>
        </div>
        <Button icon={Plus} onClick={() => setActiveTask({})}>
          New Task
        </Button>
      </div>

      {isLoading && <Loader fullScreen label="Loading your planner..." />}

      {!isLoading && !hasTasks && (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 py-20 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            Nothing planned yet — add your first task.
          </p>
        </div>
      )}

      {!isLoading &&
        hasTasks &&
        Object.entries(groups).map(([label, groupTasksList]) =>
          groupTasksList.length > 0 ? (
            <div key={label}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                {label} ({groupTasksList.length})
              </h3>
              <div className="space-y-3">
                {groupTasksList.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={handleToggle}
                    onEdit={setActiveTask}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          ) : null
        )}

      {activeTask && (
        <TaskForm
          task={activeTask}
          onSave={handleSave}
          onClose={() => setActiveTask(null)}
          onDelete={handleDelete}
          isSaving={isSaving}
        />
      )}

    </div>
  );
}

export default StudyPlanner;
