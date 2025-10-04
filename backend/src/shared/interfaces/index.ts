export interface ISuccessResponse {
  statusCode: number;
  message: string;
  results: any;
}

export interface ICreateShift {
  name: string;
  date: string;
  startTime: string;
  endTime: string;
}

export interface IUpdateShift {
  name?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
}

export interface IShiftFilter {
  startDate?: string;
  endDate?: string;
}
