import { api } from "../axios";

export const adminApi = {
  register: (data: any) => api.post("/admin/register", data),
  login: (data: any) => api.post("/admin/login", data),
  logout: (data: any) => api.post("/admin/logout", data),
  refresh: (data: any) => api.post("/admin/refresh", data),
  getAll: () => api.get("/admin"),
  getById: (id: number) => api.get(`/admin/${id}`),
  update: (id: number, data: any) => api.patch(`/admin/${id}`, data),
  delete: (id: number) => api.delete(`/admin/${id}`),
};
