import api from "./axios";

export const getActions = async () => {
  const response = await api.get("/EncroachmentAction");
  return response.data;
};

export const getActionById = async (id: number) => {
  const response = await api.get(`/EncroachmentAction/${id}`);
  return response.data;
};

export const createAction = async (data: any) => {
  const response = await api.post(
    "/EncroachmentAction",
    data
  );

  return response.data;
};