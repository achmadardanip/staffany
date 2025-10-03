import { ChevronLeft } from "lucide-react";

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBack?: () => void;
}

export default function Header({ title = "StaffAny Scheduler", showBackButton = false, onBack }: HeaderProps) {
  return (
    <div className="header">
      <div className="flex items-center">
        {showBackButton && (
          <button 
            className="back-button mr-4" 
            onClick={onBack}
            data-testid="button-back"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <div className="header-title">{title}</div>
      </div>
    </div>
  );
}
