import api from "./axios";

export const getShifts = async () => {
  const response = await api.get("/Shift");
  return response.data;
};

export const getShiftById = async (id: number) => {
  const response = await api.get(`/Shift/${id}`);
  return response.data;
};

export const createShift = async (data: any) => {
  const response = await api.post(
    "/Shift",
    data
  );

  return response.data;
};