import { ClashingShift } from "@/types";
import { formatTime } from "@/utils/dateUtils";

interface ClashModalProps {
  isOpen: boolean;
  clashingShift?: ClashingShift;
  onCancel: () => void;
  onIgnore: () => void;
}

export default function ClashModal({ isOpen, clashingShift, onCancel, onIgnore }: ClashModalProps) {
  if (!isOpen || !clashingShift) return null;

  return (
    <div className={`modal-overlay ${isOpen ? 'active' : ''}`} data-testid="modal-clash">
      <div className="modal">
        <h2 className="modal-title" data-testid="text-modal-title">
          Shift Clash Warning
        </h2>
        <div className="modal-content" data-testid="text-modal-content">
          <p>This shift clashes with an existing shift.</p>
          <strong data-testid="text-clashing-shift-name">
            {clashingShift.name}
          </strong>
          <div style={{ color: '#757575', fontSize: '13px', marginTop: '4px' }}>
            <span>Date: <span data-testid="text-clashing-shift-date">{clashingShift.date}</span></span><br />
            <span>Time: <span data-testid="text-clashing-shift-time">
              {formatTime(clashingShift.startTime)} - {formatTime(clashingShift.endTime)}
            </span></span>
          </div>
          <p style={{ marginTop: '16px' }}>Do you want to proceed anyway?</p>
        </div>
        <div className="modal-actions">
          <button 
            className="btn-text" 
            onClick={onCancel}
            data-testid="button-cancel-clash"
          >
            CANCEL
          </button>
          <button 
            className="btn-text" 
            style={{ color: '#4DD0E1', fontWeight: '500' }} 
            onClick={onIgnore}
            data-testid="button-ignore-clash"
          >
            IGNORE
          </button>
        </div>
      </div>
    </div>
  );
}
