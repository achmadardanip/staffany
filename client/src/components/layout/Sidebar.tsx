import { Home } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div style={{ padding: '24px 24px 32px' }}>
        <div className="sidebar-section-title">Dashboard</div>
      </div>
      <div className="sidebar-item active" data-testid="nav-shifts">
        <Home size={20} style={{ marginRight: '16px' }} />
        <span>Shifts</span>
      </div>
    </div>
  );
}
