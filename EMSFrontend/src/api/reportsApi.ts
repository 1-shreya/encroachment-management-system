import api from "./axios";

export const getDashboardReport =
  async () => {
    const response =
      await api.get(
        "/Reports/dashboard"
      );

    return response.data;
  };