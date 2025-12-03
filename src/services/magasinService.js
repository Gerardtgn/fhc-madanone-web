import api from "./api";

const  magasinService = {
  getAll: () => api.get("/magasins"),
  create: (data) => api.post("/magasins", data),
  update: (id, data) => api.put(`/magasins/${id}`, data),
  delete: (id) => api.delete(`/magasins/${id}`),
};
export default magasinService;