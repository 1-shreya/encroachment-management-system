import api from "./axios";

export const createShiftAssignment =
  async (data: any) => {
    const response =
      await api.post(
        "/ShiftAssignment",
        data
      );

    return response.data;
};

export const getShiftAssignments =
  async () => {
    const response =
      await api.get(
        "/ShiftAssignment"
      );

    return response.data;
};