import { api } from "../axios";

export const employeeApi = {
  create: (data: any) => api.post("/employee", data),
  getAll: () => api.get("/employee"),
  getById: (id: number) => api.get(`/employee/${id}`),
  update: (id: number, data: any) => api.patch(`/employee/${id}`, data),
  delete: (id: number) => api.delete(`/employee/${id}`),
};
