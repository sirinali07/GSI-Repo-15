import { Check, CircleDashed, Clock3, ListTodo } from "lucide-react";

const cards = [
  { key: "total", label: "Total tasks", icon: ListTodo, tone: "violet" },
  { key: "todo", label: "To do", icon: CircleDashed, tone: "blue" },
  { key: "progress", label: "In progress", icon: Clock3, tone: "amber" },
  { key: "completed", label: "Completed", icon: Check, tone: "green" },
];

export default function StatsGrid({ stats }) {
  return (
    <section className="stats-grid" aria-label="Task statistics">
      {cards.map(({ key, label, icon: Icon, tone }) => (
        <article className="stat-card" key={key}>
          <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
          <div className="stat-copy"><span>{label}</span><strong>{stats[key]}</strong></div>
          {key === "completed" && stats.total > 0 && (
            <span className="stat-caption">{Math.round((stats.completed / stats.total) * 100)}% done</span>
          )}
        </article>
      ))}
    </section>
  );
}
