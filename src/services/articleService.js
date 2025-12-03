import api from "./api";


const articleService = {
getAll: async (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  return api.get(`/articles?${params}`);
},

  getOne: async (id) => {
    return api.get(`articles/${id}`);
  },

  create: async (data) => {
    return api.post('/articles', data);
  },

  update: async (id, data) => {
    return api.put(`/articles/${id}`, data);
  },

  delete: async (id) => {
    return api.delete(`/articles/${id}`);
  },
};

export default articleService;