import api from "./api";

const familleService = {
  getByMagasin: (id) => api.get(`/familles/magasin/${id}`),
  create: (data) => api.post("/familles", data),
  update: (id, data) => api.put(`/familles/${id}`, data),
  delete: (id) => api.delete(`/familles/${id}`),
};

export default familleService;