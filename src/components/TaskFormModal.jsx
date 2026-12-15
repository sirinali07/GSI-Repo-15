import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { PRIORITIES, STATUSES } from "../utils/tasks.js";

const EMPTY_TASK = {
  title: "",
  description: "",
  priority: "Medium",
  status: "To Do",
  dueDate: "",
};

export default function TaskFormModal({ task, onClose, onSave }) {
  const [form, setForm] = useState(task ? { ...task } : { ...EMPTY_TASK });
  const [error, setError] = useState("");

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError("Enter a task title to continue.");
      return;
    }
    if (form.dueDate && form.dueDate < new Date().toISOString().slice(0, 10)) {
      setError("Due date cannot be in the past.");
      return;
    }
    onSave({ ...form, title, description: form.description.trim() });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div>
            <span className="eyebrow">{task ? "TASK DETAILS" : "NEW TASK"}</span>
            <h2 id="modal-title">{task ? "Edit task" : "Create a task"}</h2>
          </div>
          <button className="icon-button close-button" aria-label="Close dialog" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <label className="form-field">
            <span>Task title <b>*</b></span>
            <input
              autoFocus
              name="title"
              value={form.title}
              onChange={updateField}
              placeholder="e.g. Plan the product launch"
              maxLength={100}
              aria-invalid={Boolean(error && !form.title.trim())}
            />
          </label>
          <label className="form-field">
            <span>Description <small>Optional</small></span>
            <textarea name="description" value={form.description} onChange={updateField} rows="3" maxLength={500} placeholder="Add a few details about this task..." />
          </label>
          <div className="form-row">
            <label className="form-field">
              <span>Priority</span>
              <select name="priority" value={form.priority} onChange={updateField}>
                {PRIORITIES.map((priority) => <option key={priority}>{priority}</option>)}
              </select>
            </label>
            <label className="form-field">
              <span>Status</span>
              <select name="status" value={form.status} onChange={updateField}>
                {STATUSES.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
          </div>
          <label className="form-field">
            <span>Due date <small>Optional</small></span>
            <input type="date" name="dueDate" value={form.dueDate} onChange={updateField} min={new Date().toISOString().slice(0, 10)} />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions">
            <button type="button" className="button button-quiet" onClick={onClose}>Cancel</button>
            <button type="submit" className="button button-primary">{task ? "Save changes" : "Create task"}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
