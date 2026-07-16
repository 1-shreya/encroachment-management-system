import api from "./axios";

export const getDashboard = async () => {
  const response = await api.get("/Encroachment/dashboard");
  return response.data;
};

export const getEncroachments = async () => {
  const response = await api.get("/Encroachment");
  return response.data;
};

export const deleteEncroachment = async (id: number) => {
  const response = await api.delete(`/Encroachment/${id}`);
  return response.data;
};

export const searchEncroachments = async (citizenName: string) => {
  const response = await api.get(
    `/Encroachment/search?citizenName=${citizenName}`
  );

  return response.data;
};

export const getEncroachmentById = async (id: number) => {
  const response = await api.get(`/Encroachment/${id}`);
  return response.data;
};


export const updateEncroachment = async (
  id: number,
  data: any
) => {
  const response = await api.put(
    `/Encroachment/${id}`,
    data
  );

  return response.data;
};

export const createEncroachment = async (data: any) => {
  const response = await api.post("/Encroachment", data);
  return response.data;
};

