import { api, ApiResponse } from "./index";

export interface ShiftData {
  id: string;
  name: string;
  date: string;
  startTime: string;
  endTime: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ShiftFilter {
  startDate?: string;
  endDate?: string;
}

export interface WeekData {
  id: string;
  startDate: string;
  endDate: string;
  isPublished: boolean;
  publishedAt?: string;
  createdAt?: string;
}

export const getShifts = async (filter?: ShiftFilter): Promise<ApiResponse<ShiftData[]>> => {
  const response = await api.get("/shifts", { params: filter });
  return response.data;
};

export const getShiftById = async (id: string): Promise<ApiResponse<ShiftData>> => {
  const response = await api.get(`/shifts/${id}`);
  return response.data;
};

export const createShift = async (
  shift: Omit<ShiftData, "id" | "createdAt" | "updatedAt">,
  ignoreClash?: boolean
): Promise<ApiResponse<ShiftData>> => {
  const response = await api.post("/shifts", shift, {
    params: ignoreClash ? { ignoreClash: "true" } : {},
  });
  return response.data;
};

export const updateShiftById = async (
  id: string,
  shift: Partial<Omit<ShiftData, "id" | "createdAt" | "updatedAt">>,
  ignoreClash?: boolean
): Promise<ApiResponse<ShiftData>> => {
  const response = await api.put(`/shifts/${id}`, shift, {
    params: ignoreClash ? { ignoreClash: "true" } : {},
  });
  return response.data;
};

export const deleteShiftById = async (id: string): Promise<void> => {
  await api.delete(`/shifts/${id}`);
};

export const getWeek = async (startDate: string): Promise<ApiResponse<WeekData>> => {
  const response = await api.get(`/weeks/${startDate}`);
  return response.data;
};

export const publishWeek = async (startDate: string): Promise<ApiResponse<WeekData>> => {
  const response = await api.post(`/weeks/${startDate}/publish`);
  return response.data;
};

export const checkWeekPublished = async (date: string): Promise<ApiResponse<{ isPublished: boolean }>> => {
  const response = await api.get(`/weeks/${date}/published`);
  return response.data;
};
