export interface ClashingShift {
  id: string;
  name: string;
  date: string;
  startTime: string;
  endTime: string;
}

export interface ShiftFormData {
  name: string;
  date: string;
  startTime: string;
  endTime: string;
}

export interface WeekRange {
  startDate: string;
  endDate: string;
  weekLabel: string;
}
