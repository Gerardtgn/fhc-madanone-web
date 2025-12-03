import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash, AlertCircle, Store, Layers, Loader2 } from "lucide-react";
import magasinService from "../services/magasinService";
import familleService from "../services/familleService";

import MagasinFormModal from "../components/magasins/MagasinFormModal";
import FamilleFormModal from "../components/magasins/FamilleFormModal";
import DeleteConfirmModal from "../components/common/DeleteConfirmModal";

const MagasinPage = () => {
  // Données
  const [magasins, setMagasins] = useState([]);
  const [familles, setFamilles] = useState([]);
  const [selectedMagasin, setSelectedMagasin] = useState(null);

  // États UI (Modales)
  const [isMagasinModalOpen, setIsMagasinModalOpen] = useState(false);
  const [isFamilleModalOpen, setIsFamilleModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // États d'édition/suppression
  const [editingMagasin, setEditingMagasin] = useState(null);
  const [editingFamille, setEditingFamille] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deleteType, setDeleteType] = useState(""); // magasin | famille

  // États de Chargement et Erreurs
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false); // Pour les boutons de sauvegarde
  const [error, setError] = useState(null);

  // --- CHARGEMENT INITIAL ---
  useEffect(() => {
    loadMagasins();
  }, []);

  const loadMagasins = async () => {
    try {
      setIsPageLoading(true);
      const res = await magasinService.getAll();
      setMagasins(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les magasins. Vérifiez votre connexion.");
    } finally {
      setIsPageLoading(false);
    }
  };

  const loadFamilles = async (magasinId) => {
    try {
      // Petit loading local si besoin, ou juste update
      const res = await familleService.getByMagasin(magasinId);
      setFamilles(res.data);
    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des familles.");
    }
  };

  // --- SÉLECTION ---
  const handleSelectMagasin = (magasin) => {
    setSelectedMagasin(magasin);
    loadFamilles(magasin.id);
  };

  // --- CRUD MAGASIN ---
  const handleSaveMagasin = async (data) => {
    setActionLoading(true);
    setError(null);
    try {
      if (editingMagasin) {
        await magasinService.update(editingMagasin.id, data);
      } else {
        await magasinService.create(data);
      }
      await loadMagasins();
      setIsMagasinModalOpen(false); // Fermer seulement si succès
      setEditingMagasin(null);
    } catch (err) {
      console.error(err);
      setError("Échec de l'enregistrement du magasin.");
    } finally {
      setActionLoading(false);
    }
  };

  // --- CRUD FAMILLE ---
  const handleSaveFamille = async (data) => {
    setActionLoading(true);
    setError(null);
    try {
      if (editingFamille) {
        await familleService.update(editingFamille.id, data);
      } else {
        await familleService.create({ ...data, magasin_id: selectedMagasin.id });
      }
      await loadFamilles(selectedMagasin.id);
      setIsFamilleModalOpen(false);
      setEditingFamille(null);
    } catch (err) {
      console.error(err);
      setError("Échec de l'enregistrement de la famille.");
    } finally {
      setActionLoading(false);
    }
  };

  // --- SUPPRESSION ---
  const handleConfirmDelete = async () => {
    setActionLoading(true);
    try {
      if (deleteType === "magasin") {
        await magasinService.delete(itemToDelete.id);
        setSelectedMagasin(null);
        setFamilles([]);
        await loadMagasins();
      } else if (deleteType === "famille") {
        await familleService.delete(itemToDelete.id);
        await loadFamilles(selectedMagasin.id);
      }
      setIsDeleteModalOpen(false);
      setItemToDelete(null);
    } catch (err) {
      console.error(err);
      setError("Impossible de supprimer l'élément.");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-slate-800">
      
      {/* En-tête */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <Store className="text-blue-600" size={32} />
          Gestion des Rayons & Familles
        </h1>
        <p className="text-slate-500 mt-1">Organisez la structure de votre supermarché</p>
      </header>

      {/* Gestion des erreurs globale */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded mb-6 flex items-center gap-3 shadow-sm">
          <AlertCircle size={20} />
          <span>{error}</span>
          <button onClick={() => setError(null)} className="ml-auto text-sm underline">Fermer</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* COLONNE 1: LISTE MAGASINS */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[600px]">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
            <div className="flex items-center gap-2 text-lg font-bold text-slate-800">
              <Store className="text-slate-400" size={20} />
              <h2>Rayons</h2>
            </div>
            <button
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium shadow-blue-200 shadow-lg"
              onClick={() => {
                setEditingMagasin(null);
                setIsMagasinModalOpen(true);
              }}
            >
              <Plus size={16} /> Nouveau
            </button>
          </div>

          <div className="p-4 overflow-y-auto flex-1 space-y-2 scrollbar-thin scrollbar-thumb-gray-200">
            {isPageLoading ? (
              <div className="flex justify-center items-center h-40 text-gray-400">
                <Loader2 className="animate-spin mr-2" /> Chargement...
              </div>
            ) : magasins.length === 0 ? (
              <div className="text-center py-10 text-gray-400 italic">Aucun magasin configuré.</div>
            ) : (
              magasins.map((m) => (
                <div
                  key={m.id}
                  onClick={() => handleSelectMagasin(m)}
                  className={`group p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center
                    ${selectedMagasin?.id === m.id 
                      ? "bg-blue-50 border-blue-200 shadow-inner" 
                      : "bg-white border-gray-100 hover:border-blue-300 hover:shadow-md"
                    }
                  `}
                >
                  <div>
                    <h3 className={`font-semibold ${selectedMagasin?.id === m.id ? "text-blue-800" : "text-slate-700"}`}>{m.nom}</h3>
                    {m.description && <p className="text-xs text-slate-400 mt-1 truncate max-w-[200px]">{m.description}</p>}
                  </div>
                  
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition"
                      onClick={(e) => { e.stopPropagation(); setEditingMagasin(m); setIsMagasinModalOpen(true); }}
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition"
                      onClick={(e) => { e.stopPropagation(); setDeleteType("magasin"); setItemToDelete(m); setIsDeleteModalOpen(true); }}
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* COLONNE 2: LISTE FAMILLES */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[600px]">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
            <div className="flex items-center gap-2 text-lg font-bold text-slate-800">
              <Layers className="text-slate-400" size={20} />
              <h2>
                {selectedMagasin ? (
                  <span className="flex items-center gap-2">
                    Familles <span className="text-gray-300">|</span> <span className="text-blue-600">{selectedMagasin.nom}</span>
                  </span>
                ) : "Familles"}
              </h2>
            </div>
            <button
              disabled={!selectedMagasin}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none transition text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium shadow-emerald-200 shadow-lg"
              onClick={() => {
                setEditingFamille(null);
                setIsFamilleModalOpen(true);
              }}
            >
              <Plus size={16} /> Nouvelle Famille
            </button>
          </div>

          <div className="p-4 overflow-y-auto flex-1">
            {!selectedMagasin ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <Store size={48} className="mb-4 text-gray-200" />
                <p>Sélectionnez un magasin à gauche</p>
                <p className="text-sm">pour gérer ses familles de produits.</p>
              </div>
            ) : familles.length === 0 ? (
              <div className="text-center py-10 text-gray-400 italic">Aucune famille dans ce rayon.</div>
            ) : (
              <ul className="space-y-2">
                {familles.map((f) => (
                  <li
                    key={f.id}
                    className="p-3 rounded-lg border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm transition flex justify-between items-center group"
                  >
                    <span className="text-slate-700 font-medium pl-2 border-l-4 border-emerald-400">{f.nom}</span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition"
                        onClick={() => { setEditingFamille(f); setIsFamilleModalOpen(true); }}
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition"
                        onClick={() => { setDeleteType("famille"); setItemToDelete(f); setIsDeleteModalOpen(true); }}
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Modales avec Props Loading */}
      <MagasinFormModal
        isOpen={isMagasinModalOpen}
        onClose={() => { if(!actionLoading) setIsMagasinModalOpen(false); }} // Empêche fermeture si loading
        onSave={handleSaveMagasin}
        editingMagasin={editingMagasin}
        isLoading={actionLoading}
      />

      <FamilleFormModal
        isOpen={isFamilleModalOpen}
        onClose={() => { if(!actionLoading) setIsFamilleModalOpen(false); }}
        onSave={handleSaveFamille}
        editingFamille={editingFamille}
        isLoading={actionLoading}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => { if(!actionLoading) setIsDeleteModalOpen(false); }}
        onConfirm={handleConfirmDelete}
        itemName={itemToDelete?.nom}
        isLoading={actionLoading}
      />
    </div>
  );
};

export default MagasinPage;