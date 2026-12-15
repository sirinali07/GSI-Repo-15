export const STATUSES = ["To Do", "In Progress", "Completed"];
export const PRIORITIES = ["High", "Medium", "Low"];
const STORAGE_KEY = "taskflow.tasks";

export function loadTasks() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return { tasks: [], error: null };

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new Error("Saved task data is invalid.");

    return {
      tasks: parsed.filter(
        (task) =>
          task &&
          typeof task.id === "string" &&
          typeof task.title === "string" &&
          STATUSES.includes(task.status) &&
          PRIORITIES.includes(task.priority),
      ),
      error: null,
    };
  } catch (error) {
    console.error("Unable to load saved tasks:", error);
    return {
      tasks: [],
      error: "Saved tasks could not be loaded. Your browser storage may be unavailable.",
    };
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return null;
  } catch (error) {
    console.error("Unable to save tasks:", error);
    return "Changes could not be saved to browser storage.";
  }
}

export function formatDueDate(date) {
  if (!date) return null;
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
