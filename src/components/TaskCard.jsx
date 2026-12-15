import { CalendarDays, MoreHorizontal } from "lucide-react";
import { formatDueDate, STATUSES } from "../utils/tasks.js";

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
          <span className="priority-dot" />{task.priority}
        </span>
        <div className="task-actions">
          <button className="icon-button" aria-label={`Edit ${task.title}`} onClick={() => onEdit(task)}>
            <MoreHorizontal size={19} />
          </button>
          <div className="task-menu">
            <button onClick={() => onEdit(task)}>Edit task</button>
            <button className="danger-action" onClick={() => onDelete(task.id)}>Delete task</button>
          </div>
        </div>
      </div>
      <h3>{task.title}</h3>
      {task.description && <p className="task-description">{task.description}</p>}
      <div className="task-card-footer">
        <label className="status-select-label">
          <span className="sr-only">Status for {task.title}</span>
          <select
            value={task.status}
            onChange={(event) => onStatusChange(task.id, event.target.value)}
            aria-label={`Status for ${task.title}`}
          >
            {STATUSES.map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
        {task.dueDate && (
          <span className="due-date"><CalendarDays size={14} />{formatDueDate(task.dueDate)}</span>
        )}
      </div>
    </article>
  );
}
