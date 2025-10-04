import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div style={{ padding: '24px 24px 32px' }}>
        {!isCollapsed && <div className="sidebar-section-title">Dashboard</div>}
      </div>
      <div className="sidebar-item active" data-testid="nav-shifts">
        <Briefcase size={20} style={{ marginRight: isCollapsed ? '0' : '16px' }} />
        {!isCollapsed && <span>Shifts</span>}
      </div>
      
      <button 
        className="sidebar-toggle"
        onClick={onToggle}
        data-testid="button-toggle-sidebar"
      >
        {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>
    </div>
  );
}
