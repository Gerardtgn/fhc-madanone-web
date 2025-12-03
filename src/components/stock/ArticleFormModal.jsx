import React, { useState, useEffect } from "react";
import { X, Loader2, Info, DollarSign, Users, Package, TrendingDown, TrendingUp } from "lucide-react";
import fournisseurService from "../../services/fournisseurService"; 

const ArticleFormModal = ({ isOpen, onClose, onSave, article, familleId, isLoading }) => {
  const [formData, setFormData] = useState({
    nom: "",
    code_barre: "",
    famille_id: "",
    stock_actuel: 0,
    prix_achat: 0,
    
    // Paliers
    prix_unitaire: 0, // Détail

    quantite_moyenne: 0,
    prix_moyen: 0,

    quantite_gros: 0,
    prix_gros: 0,

    fournisseurs: [],
  });

  const [activeTab, setActiveTab] = useState("general");
  const [allFournisseurs, setAllFournisseurs] = useState([]);
  const [errors, setErrors] = useState({});
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadFournisseurs();
      setErrors({});
      setActiveTab("general");

      if (article) {
        setFormData({
          ...article,
          famille_id: article.famille_id || familleId,
          fournisseurs: article.fournisseurs ? article.fournisseurs.map(f => f.id) : [],
        });
      } else {
        setFormData({
          nom: "",
          code_barre: "",
          famille_id: familleId || "",
          stock_actuel: 0,
          prix_achat: 0,
          prix_unitaire: 0,
          quantite_moyenne: 6, // Valeur par défaut suggérée
          prix_moyen: 0,
          quantite_gros: 12, // Valeur par défaut suggérée
          prix_gros: 0,
          fournisseurs: [],
        });
      }
    }
  }, [isOpen, article, familleId]);

  const loadFournisseurs = async () => {
    setLoadingData(true);
    try {
      // Assurez-vous d'avoir un service fournisseurService.getAll() qui retourne { data: [...] }
      const res = await fournisseurService.getAll(); 
      setAllFournisseurs(res.data);
    } catch (err) {
      console.error("Erreur chargement fournisseurs", err);
    } finally {
      setLoadingData(false);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nom) newErrors.nom = "Le nom est requis.";
    if (!formData.famille_id) newErrors.famille_id = "La famille est requise.";
    
    if (formData.prix_achat < 0) newErrors.prix_achat = "Prix invalide.";
    if (formData.prix_unitaire <= 0) newErrors.prix_unitaire = "Requis.";
    
    if (formData.quantite_moyenne <= 0) newErrors.quantite_moyenne = "Requis.";
    if (formData.prix_moyen <= 0) newErrors.prix_moyen = "Requis.";
    
    if (formData.quantite_gros <= 0) newErrors.quantite_gros = "Requis.";
    if (formData.prix_gros <= 0) newErrors.prix_gros = "Requis.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
    } else {
      setActiveTab("prix"); // Bascule sur l'onglet prix pour montrer les erreurs
    }
  };

  const toggleFournisseur = (id) => {
    setFormData(prev => {
      const current = prev.fournisseurs || [];
      if (current.includes(id)) {
        return { ...prev, fournisseurs: current.filter(fid => fid !== id) };
      } else {
        return { ...prev, fournisseurs: [...current, id] };
      }
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {article ? "Modifier l'article" : "Nouvel Article"}
            </h2>
            <p className="text-xs text-slate-500">Configuration du produit et des tarifs</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-200 transition">
            <X size={24} />
          </button>
        </div>

        {/* Onglets */}
        <div className="flex border-b border-gray-200 px-6 gap-6 bg-white">
          <button
            onClick={() => setActiveTab("general")}
            className={`py-3 text-sm font-medium flex items-center gap-2 border-b-2 transition ${activeTab === "general" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <Info size={16} /> Infos Générales
          </button>
          <button
            onClick={() => setActiveTab("prix")}
            className={`py-3 text-sm font-medium flex items-center gap-2 border-b-2 transition ${activeTab === "prix" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <DollarSign size={16} /> Tarifs
          </button>
          <button
            onClick={() => setActiveTab("fournisseurs")}
            className={`py-3 text-sm font-medium flex items-center gap-2 border-b-2 transition ${activeTab === "fournisseurs" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <Users size={16} /> Fournisseurs <span className="bg-gray-100 text-gray-600 px-1.5 rounded-full text-xs">{formData.fournisseurs?.length || 0}</span>
          </button>
        </div>

        {/* Corps du formulaire */}
        <div className="p-6 overflow-y-auto flex-1 bg-white">
          <form id="articleForm" onSubmit={handleSubmit}>
            
            {/* --- TAB 1: GENERAL --- */}
            {activeTab === "general" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      autoFocus
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:outline-none ${errors.nom ? "border-red-300 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"}`}
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    />
                    {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Code Barre</label>
                    <div className="flex">
                       <input
                        type="text"
                        className="w-full border border-gray-300 rounded-l-lg px-3 py-2 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                        value={formData.code_barre}
                        onChange={(e) => setFormData({ ...formData, code_barre: e.target.value })}
                        placeholder="Scan..."
                      />
                      <button type="button" className="bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg px-3 text-gray-500">
                        Scan
                      </button>
                    </div>
                  </div>
                  
                  <div className="col-span-2 bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-4">
                     <div className="bg-blue-100 p-2 rounded-full text-blue-600"><Package size={20}/></div>
                     <div className="flex-1">
                        <label className="block text-sm font-bold text-blue-900 mb-1">Stock Actuel</label>
                        <input
                          type="number"
                          className="w-full border-blue-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-200 focus:outline-none font-bold text-slate-700"
                          value={formData.stock_actuel}
                          onChange={(e) => setFormData({ ...formData, stock_actuel: parseInt(e.target.value) || 0 })}
                        />
                     </div>
                     <div className="text-xs text-blue-600 max-w-[200px]">
                        Quantité disponible actuellement.
                     </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- TAB 2: PRIX (COMPLET) --- */}
            {activeTab === "prix" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                
                {/* PRIX ACHAT */}
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-100">
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Prix d'achat</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">Fr</span>
                        <input
                          type="number"
                          className="w-full pl-8 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-200"
                          value={formData.prix_achat}
                          onChange={(e) => setFormData({ ...formData, prix_achat: parseFloat(e.target.value) || 0 })}
                        />
                      </div>
                   </div>
                </div>


                {/* PRIX VENTE DÉTAIL */}
                <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-sm mb-4">
                   <div className="flex justify-between items-start mb-2">
                      <label className="text-blue-600 font-bold flex items-center gap-2">
                         <DollarSign size={16} /> Vente au Détail (Unitaire)
                      </label>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">Standard</span>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="block text-xs text-gray-500 mb-1">Quantité Min.</label>
                         <input type="number" disabled value="1" className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-gray-500" />
                      </div>
                      <div>
                         <label className="block text-xs text-gray-500 mb-1">Prix Unitaire <span className="text-red-500">*</span></label>
                         <input
                            type="number"
                            className={`w-full border rounded px-3 py-2 font-bold text-blue-700 ${errors.prix_unitaire ? "border-red-300 bg-red-50" : "border-emerald-300"}`}
                            value={formData.prix_unitaire}
                            onChange={(e) => setFormData({ ...formData, prix_unitaire: parseFloat(e.target.value) || 0 })}
                         />
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {/* PRIX MOYEN */}
                    <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-sm">
                       <div className="flex justify-between items-start mb-2">
                          <label className="text-blue-800 font-bold flex items-center gap-2">
                             <TrendingUp size={16} /> Demi-Gros / Moyen
                          </label>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div>
                             <label className="block text-xs text-gray-500 mb-1">Quantité Min. <span className="text-red-500">*</span></label>
                             <input
                                type="number"
                                className={`w-full border rounded px-3 py-2 ${errors.quantite_moyenne ? "border-red-300" : "border-gray-300"}`}
                                value={formData.quantite_moyenne}
                                onChange={(e) => setFormData({ ...formData, quantite_moyenne: parseInt(e.target.value) || 0 })}
                             />
                          </div>
                          <div>
                             <label className="block text-xs text-gray-500 mb-1">Prix Appliqué <span className="text-red-500">*</span></label>
                             <input
                                type="number"
                                className={`w-full border rounded px-3 py-2 font-semibold ${errors.prix_moyen ? "border-red-300" : "border-gray-300"}`}
                                value={formData.prix_moyen}
                                onChange={(e) => setFormData({ ...formData, prix_moyen: parseFloat(e.target.value) || 0 })}
                             />
                          </div>
                       </div>
                    </div>

                    {/* PRIX GROS */}
                    <div className="bg-white border border-purple-200 rounded-xl p-4 shadow-sm">
                       <div className="flex justify-between items-start mb-2">
                          <label className="text-purple-800 font-bold flex items-center gap-2">
                             <TrendingDown size={16} /> Gros / Cartons
                          </label>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div>
                             <label className="block text-xs text-gray-500 mb-1">Quantité Min. <span className="text-red-500">*</span></label>
                             <input
                                type="number"
                                className={`w-full border rounded px-3 py-2 ${errors.quantite_gros ? "border-red-300" : "border-gray-300"}`}
                                value={formData.quantite_gros}
                                onChange={(e) => setFormData({ ...formData, quantite_gros: parseInt(e.target.value) || 0 })}
                             />
                          </div>
                          <div>
                             <label className="block text-xs text-gray-500 mb-1">Prix Appliqué <span className="text-red-500">*</span></label>
                             <input
                                type="number"
                                className={`w-full border rounded px-3 py-2 font-semibold ${errors.prix_gros ? "border-red-300" : "border-gray-300"}`}
                                value={formData.prix_gros}
                                onChange={(e) => setFormData({ ...formData, prix_gros: parseFloat(e.target.value) || 0 })}
                             />
                          </div>
                       </div>
                    </div>
                </div>

              </div>
            )}

            {/* --- TAB 3: FOURNISSEURS --- */}
            {activeTab === "fournisseurs" && (
              <div className="animate-in fade-in duration-300">
                <p className="text-sm text-gray-500 mb-4">Sélectionnez les fournisseurs qui approvisionnent ce produit.</p>
                
                {loadingData ? (
                  <div className="flex justify-center py-8"><Loader2 className="animate-spin text-blue-500" /></div>
                ) : allFournisseurs.length === 0 ? (
                  <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                    <p className="text-gray-400">Aucun fournisseur enregistré.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-2">
                    {allFournisseurs.map((f) => (
                      <label 
                        key={f.id} 
                        className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all
                          ${formData.fournisseurs.includes(f.id) 
                            ? "bg-blue-50 border-blue-200 shadow-sm" 
                            : "bg-white border-gray-100 hover:bg-gray-50"
                          }`}
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 mr-3"
                          checked={formData.fournisseurs.includes(f.id)}
                          onChange={() => toggleFournisseur(f.id)}
                        />
                        <div>
                          <p className="font-medium text-sm text-slate-700">{f.nom}</p>
                          <p className="text-xs text-slate-400">{f.telephone || "Sans contact"}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}

          </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-slate-600 font-medium hover:bg-white hover:shadow-sm rounded-lg border border-transparent hover:border-gray-200 transition"
            disabled={isLoading}
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center gap-2"
          >
            {isLoading && <Loader2 size={18} className="animate-spin" />}
            {isLoading ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ArticleFormModal;