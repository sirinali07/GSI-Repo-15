import { CheckSquare, LayoutDashboard, Settings2 } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="brand" href="#" aria-label="Taskflow home">
        <span className="brand-mark"><CheckSquare size={20} strokeWidth={2.5} /></span>
        <span>taskflow</span>
      </a>
      <div className="workspace-label">WORKSPACE</div>
      <nav aria-label="Main navigation">
        <a className="nav-link active" href="#overview" aria-current="page">
          <LayoutDashboard size={18} />
          <span>Overview</span>
        </a>
        <a className="nav-link" href="#tasks">
          <CheckSquare size={18} />
          <span>My tasks</span>
        </a>
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <span className="tip-icon">✦</span>
          <strong>Make space for focus</strong>
          <p>Small steps add up to big things.</p>
        </div>
        <a className="nav-link settings-link" href="#settings">
          <Settings2 size={18} />
          <span>Settings</span>
        </a>
        <div className="profile">
          <div className="avatar">JD</div>
          <div><strong>Jamie Doe</strong><span>Personal workspace</span></div>
        </div>
      </div>
    </aside>
  );
}
