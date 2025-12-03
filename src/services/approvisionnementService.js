import api from './api'; 


const approvisionnementService = {
  /**
    retourne les données sous cette forme : [{ id: "uuid", quantite: 10 }]
   */
 restock: async (items) => {
  const payload = {
    panier: items.map(item => ({
      id: item.id,
      nom: item.nom,
      prix_unitaire: item.prix_unitaire,
      prix_moyen: item.prix_moyen,
      prix_gros: item.prix_gros,
      stock_initial: item.stock_initial,
      quantite: item.quantite_ajout,
      prix_achat: item.prix_achat,
    }))
  };

  const response = await api.post('/approvisionnements', payload);
  return response.data;
}
};

export default approvisionnementService;