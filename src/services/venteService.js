import api from "./api";


const venteService = {
getAll: async () => {
    return api.get('/ventes');
},


  create: async (data) => {
    return api.post('/ventes', data);
  },

  getDailyReport: async (startDate, endDate) => {
    return api.get(`/ventes/report/daily?start_date=${startDate}&end_date=${endDate}`);
  }

};

export default venteService;