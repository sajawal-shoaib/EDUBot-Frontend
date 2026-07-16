/**
 * Shared study planner constants — keeps priority labels/colors consistent
 * across the task card, form, and list grouping.
 */
export const PRIORITIES = [
  { value: "low", label: "Low", color: "cyan" },
  { value: "medium", label: "Medium", color: "orange" },
  { value: "high", label: "High", color: "red" },
];

export function getPriorityMeta(value) {
  return PRIORITIES.find((p) => p.value === value) || PRIORITIES[1];
}

export function blankTask() {
  return {
    title: "",
    subject: "",
    dueDate: "",
    priority: "medium",
    isDone: false,
  };
}
