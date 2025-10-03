import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import { getWeekRange } from "@/utils/dateUtils";

interface WeekPickerProps {
  currentDate: Date;
  onWeekChange: (direction: 'prev' | 'next') => void;
  onAddShift: () => void;
  onPublish: () => void;
  isPublished: boolean;
  publishedAt?: string;
  hasShifts: boolean;
}

export default function WeekPicker({ 
  currentDate, 
  onWeekChange, 
  onAddShift, 
  onPublish, 
  isPublished, 
  publishedAt,
  hasShifts 
}: WeekPickerProps) {
  const { weekLabel } = getWeekRange(currentDate);
  
  const formatPublishedDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="week-picker">
      <button 
        className="week-nav-button" 
        onClick={() => onWeekChange('prev')}
        data-testid="button-prev-week"
      >
        <ChevronLeft size={20} />
      </button>
      
      <div className={`week-display ${isPublished ? 'published' : ''}`}>
        {weekLabel}
      </div>
      
      <button 
        className="week-nav-button" 
        onClick={() => onWeekChange('next')}
        data-testid="button-next-week"
      >
        <ChevronRight size={20} />
      </button>
      
      {isPublished && publishedAt && (
        <div className="week-published-info">
          <div className="week-indicator published">
            <CheckCircle size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
            Week published on {formatPublishedDate(publishedAt)}
          </div>
        </div>
      )}
      
      <div className="action-buttons">
        <button 
          className="btn btn-secondary" 
          disabled={isPublished}
          onClick={onAddShift}
          data-testid="button-add-shift"
        >
          ADD SHIFT
        </button>
        <button 
          className="btn btn-primary" 
          disabled={isPublished || !hasShifts}
          onClick={onPublish}
          data-testid="button-publish"
        >
          PUBLISH
        </button>
      </div>
    </div>
  );
}
