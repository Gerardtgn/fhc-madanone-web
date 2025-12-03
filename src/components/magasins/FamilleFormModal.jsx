import React, { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";

const FamilleFormModal = ({ isOpen, onClose, onSave, editingFamille, isLoading }) => {
  const [nom, setNom] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setError("");
      if (editingFamille) setNom(editingFamille.nom);
      else setNom("");
    }
  }, [editingFamille, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nom.trim()) {
      setError("Le nom de la famille est requis.");
      return;
    }
    onSave({ nom });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in duration-200">
        
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
          <h2 className="text-lg font-bold text-slate-800">
            {editingFamille ? "Modifier Famille" : "Nouvelle Famille"}
          </h2>
          <button onClick={onClose} disabled={isLoading} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom de la famille</label>
            <input
              type="text"
              className={`w-full px-4 py-2 rounded-lg border transition focus:outline-none focus:ring-2
                ${error 
                  ? "border-red-300 focus:ring-red-200 bg-red-50" 
                  : "border-gray-300 focus:ring-emerald-200 focus:border-emerald-500"
                }`}
              placeholder="Ex: Produits Laitiers"
              value={nom}
              onChange={(e) => {
                setNom(e.target.value);
                if (error) setError("");
              }}
              disabled={isLoading}
              autoFocus
            />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="px-4 py-2 text-slate-600 font-medium hover:bg-gray-100 rounded-lg transition disabled:opacity-50"
              onClick={onClose}
              disabled={isLoading}
            >
              Annuler
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition shadow-lg shadow-emerald-200 flex items-center gap-2 disabled:bg-emerald-400"
            >
              {isLoading && <Loader2 size={16} className="animate-spin" />}
              {isLoading ? "Sauvegarde..." : "Enregistrer"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default FamilleFormModal;