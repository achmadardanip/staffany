import { Edit, Trash2, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Shift } from "@shared/schema";
import { formatTime } from "@/utils/dateUtils";
import { useState } from "react";

interface ShiftTableProps {
  shifts: Shift[];
  isPublished: boolean;
  onEdit: (shift: Shift) => void;
  onDelete: (shiftId: string) => void;
}

export default function ShiftTable({ shifts, isPublished, onEdit, onDelete }: ShiftTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  
  const totalPages = Math.ceil(shifts.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, shifts.length);
  const currentShifts = shifts.slice(startIndex, endIndex);
  
  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };
  
  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };
  
  const handleFirstPage = () => {
    setCurrentPage(1);
  };
  
  const handleLastPage = () => {
    setCurrentPage(totalPages);
  };

  if (shifts.length === 0) {
    return (
      <div className="empty-state" data-testid="text-empty-state">
        There are no records to display
      </div>
    );
  }

  return (
    <>
      <table data-testid="table-shifts">
        <thead>
          <tr>
            <th>Name</th>
            <th>Date</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentShifts.map((shift) => (
            <tr key={shift.id} data-testid={`row-shift-${shift.id}`}>
              <td data-testid={`text-shift-name-${shift.id}`}>{shift.name}</td>
              <td data-testid={`text-shift-date-${shift.id}`}>{shift.date}</td>
              <td data-testid={`text-shift-start-${shift.id}`}>{formatTime(shift.startTime)}</td>
              <td data-testid={`text-shift-end-${shift.id}`}>{formatTime(shift.endTime)}</td>
              <td>
                <span 
                  className={`action-icon ${isPublished ? 'disabled' : ''}`}
                  onClick={!isPublished ? () => onEdit(shift) : undefined}
                  data-testid={`button-edit-${shift.id}`}
                  title={isPublished ? "Edit disabled" : "Edit"}
                >
                  <Edit size={20} />
                </span>
                <span 
                  className={`action-icon ${isPublished ? 'disabled' : ''}`}
                  onClick={!isPublished ? () => onDelete(shift.id) : undefined}
                  data-testid={`button-delete-${shift.id}`}
                  title={isPublished ? "Delete disabled" : "Delete"}
                >
                  <Trash2 size={20} />
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {shifts.length > 0 && (
        <div className="pagination" data-testid="pagination">
          <span>Rows per page:</span>
          <select 
            value={rowsPerPage} 
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            data-testid="select-rows-per-page"
          >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
          <span data-testid="text-pagination-info">
            {startIndex + 1}-{endIndex} of {shifts.length}
          </span>
          <div className="pagination-nav">
            <button 
              onClick={handleFirstPage}
              disabled={currentPage === 1}
              data-testid="button-first-page"
            >
              <ChevronsLeft size={20} />
            </button>
            <button 
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              data-testid="button-prev-page"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              data-testid="button-next-page"
            >
              <ChevronRight size={20} />
            </button>
            <button 
              onClick={handleLastPage}
              disabled={currentPage === totalPages}
              data-testid="button-last-page"
            >
              <ChevronsRight size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
