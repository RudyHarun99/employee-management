import { api } from "../axios";

export const leaveApi = {
  create: (data: any) => api.post("/leave", data),
  getAll: () => api.get("/leave"),
  getById: (id: number) => api.get(`/leave/${id}`),
  update: (id: number, data: any) => api.patch(`/leave/${id}`, data),
  delete: (id: number) => api.delete(`/leave/${id}`),
};
