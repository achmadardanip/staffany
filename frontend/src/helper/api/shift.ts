import { getAxiosInstance } from ".";

export const getShifts = async () => {
  const api = getAxiosInstance();
  const { data } = await api.get("/shifts");
  return data;
};

export const getShiftById = async (id: string) => {
  const api = getAxiosInstance();
  const { data } = await api.get(`/shifts/${id}`);
  return data;
};

export const createShift = async (payload: any) => {
  const api = getAxiosInstance();
  const { data } = await api.post("/shifts", payload);
  return data;
};

export const updateShiftById = async (id: string, payload: any) => {
  const api = getAxiosInstance();
  const { data } = await api.put(`/shifts/${id}`, payload);
  return data;
};

export const deleteShiftById = async (id: string) => {
  const api = getAxiosInstance();
  const { data } = await api.delete(`/shifts/${id}`);
  return data;
};

export const publishWeek = async (startDate: string) => {
  const api = getAxiosInstance();
  const { data } = await api.post(`/weeks/${startDate}/publish`);
  return data;
};
