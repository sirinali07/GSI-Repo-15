import { useMemo, useState } from "react";
import { ArrowDownUp, BrainCircuit, Plus, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import StatsGrid from "./components/StatsGrid.jsx";
import TaskCard from "./components/TaskCard.jsx";
import TaskFormModal from "./components/TaskFormModal.jsx";
import { loadTasks, PRIORITIES, saveTasks, STATUSES } from "./utils/tasks.js";

export default function App() {
  const [initialData] = useState(loadTasks);
  const [tasks, setTasks] = useState(initialData.tasks);
  const [storageError, setStorageError] = useState(initialData.error);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All priorities");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [modalTask, setModalTask] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  const stats = useMemo(() => ({
    total: tasks.length,
    todo: tasks.filter((task) => task.status === "To Do").length,
    progress: tasks.filter((task) => task.status === "In Progress").length,
    completed: tasks.filter((task) => task.status === "Completed").length,
  }), [tasks]);

  const filteredTasks = useMemo(() => tasks.filter((task) => (
    task.title.toLowerCase().includes(search.trim().toLowerCase()) &&
    (priorityFilter === "All priorities" || task.priority === priorityFilter) &&
    (statusFilter === "All statuses" || task.status === statusFilter)
  )), [tasks, search, priorityFilter, statusFilter]);

  function commitTasks(nextTasks) {
    setTasks(nextTasks);
    setStorageError(saveTasks(nextTasks));
  }

  function saveTask(values) {
    if (modalTask) {
      commitTasks(tasks.map((task) => task.id === modalTask.id ? { ...task, ...values } : task));
    } else {
      commitTasks([{ ...values, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...tasks]);
    }
    setModalTask(null);
    setIsCreating(false);
  }

  function deleteTask(id) {
    commitTasks(tasks.filter((task) => task.id !== id));
  }

  function updateStatus(id, status) {
    commitTasks(tasks.map((task) => task.id === id ? { ...task, status } : task));
  }

  const hasFilters = Boolean(search.trim() || priorityFilter !== "All priorities" || statusFilter !== "All statuses");

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><span className="breadcrumb-divider">/</span><strong>Overview</strong></div>
          <div className="today-label"><span className="online-dot" /> Your personal workspace</div>
        </header>
        <div className="page-content">
          <section className="welcome-row">
            <div className="welcome-copy">
              <div className="eyebrow welcome-eyebrow"><Sparkles size={14} /> YOUR WORKSPACE, IN FLOW</div>
              <h1>Good morning, Jamie <span className="wave">✦</span></h1>
              <p className="welcome-subtitle">A little progress each day adds up to big results.</p>
            </div>
            <div className="hero-art" aria-hidden="true">
              <span className="hero-orbit orbit-one" />
              <span className="hero-orbit orbit-two" />
              <span className="hero-orbit orbit-three" />
              <span className="hero-sparkle sparkle-one"><Sparkles size={15} /></span>
              <span className="hero-sparkle sparkle-two"><Sparkles size={11} /></span>
              <span className="hero-chip chip-one"><span />IDEAS</span>
              <span className="hero-chip chip-two"><span />FOCUS</span>
              <div className="hero-core"><BrainCircuit size={34} strokeWidth={1.65} /></div>
            </div>
            <button className="button button-primary create-button" onClick={() => setIsCreating(true)}><Plus size={18} /> New task</button>
          </section>

          <StatsGrid stats={stats} />

          <section className="tasks-section" id="tasks">
            <div className="section-heading">
              <div><h2>Your tasks</h2><p>Keep your momentum going.</p></div>
              <span className="task-count">{filteredTasks.length} {filteredTasks.length === 1 ? "task" : "tasks"}</span>
            </div>
            <div className="toolbar">
              <label className="search-field">
                <Search size={17} />
                <span className="sr-only">Search tasks</span>
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks..." />
                {search && <button className="clear-search" onClick={() => setSearch("")} aria-label="Clear search">×</button>}
              </label>
              <div className="filter-control"><SlidersHorizontal size={15} /><label className="sr-only" htmlFor="priority-filter">Filter by priority</label>
                <select id="priority-filter" value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
                  <option>All priorities</option>{PRIORITIES.map((priority) => <option key={priority}>{priority}</option>)}
                </select>
              </div>
              <div className="filter-control"><ArrowDownUp size={15} /><label className="sr-only" htmlFor="status-filter">Filter by status</label>
                <select id="status-filter" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  <option>All statuses</option>{STATUSES.map((status) => <option key={status}>{status}</option>)}
                </select>
              </div>
            </div>

            {storageError && <div className="storage-alert" role="alert">{storageError}</div>}
            {filteredTasks.length > 0 ? (
              <div className="task-grid">
                {filteredTasks.map((task) => (
                  <TaskCard key={task.id} task={task} onEdit={setModalTask} onDelete={deleteTask} onStatusChange={updateStatus} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon"><Search size={22} /></div>
                <h3>{hasFilters ? "No tasks match your filters" : "Your task list is a blank canvas"}</h3>
                <p>{hasFilters ? "Try a different search or clear some filters." : "Create your first task and make today count."}</p>
                {hasFilters
                  ? <button className="button button-quiet" onClick={() => { setSearch(""); setPriorityFilter("All priorities"); setStatusFilter("All statuses"); }}>Clear filters</button>
                  : <button className="button button-primary" onClick={() => setIsCreating(true)}><Plus size={17} /> Create your first task</button>}
              </div>
            )}
          </section>
        </div>
      </main>
      {(isCreating || modalTask) && (
        <TaskFormModal
          task={modalTask}
          onClose={() => { setModalTask(null); setIsCreating(false); }}
          onSave={saveTask}
        />
      )}
    </div>
  );
}
