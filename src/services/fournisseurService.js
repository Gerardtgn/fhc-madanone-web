import api from "./api";

export default {
  getAll() {
    return api.get("/fournisseurs");
  },

  create(data) {
    return api.post("/fournisseurs", data);
  },

  update(id, data) {
    return api.put(`/fournisseurs/${id}`, data);
  },

  delete(id) {
    return api.delete(`/fournisseurs/${id}`);
  }
};
