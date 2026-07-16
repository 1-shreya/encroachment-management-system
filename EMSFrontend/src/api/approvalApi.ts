import api from "./axios";

export const getApprovals = async () => {
  const response = await api.get("/Approval");
  return response.data;
};
export const updateApproval = async (
  id: number,
  data: any
) => {
  const response =
    await api.put(
      `/Approval/${id}`,
      data
    );

  return response.data;
};