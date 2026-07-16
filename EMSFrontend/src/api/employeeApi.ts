import api from "./axios";

export const createEmployee = async (
  data: any
) => {
  const response =
    await api.post(
      "/Employee",
      data
    );

  return response.data;
};

export const getEmployees =
  async () => {
    const response =
      await api.get(
        "/Employee"
      );

    return response.data;
  };