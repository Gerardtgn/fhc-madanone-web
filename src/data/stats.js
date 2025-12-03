export const generateDailyStats = () => {
  return {
    sales: Math.floor(Math.random() * 150) + 50,
    revenue: (Math.random() * 5000 + 2000).toFixed(2),
    assistants: Math.floor(Math.random() * 10),
    customers: Math.floor(Math.random() * 80) + 40
  };
};

export const generateWeeklySalesData = () => {
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  return days.map((day) => ({
    name: day,
    ventes: Math.floor(Math.random() * 120) + 30,
    revenus: Math.floor(Math.random() * 4000) + 1500
  }));
};
