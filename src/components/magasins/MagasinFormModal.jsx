import React, { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";

const MagasinFormModal = ({ isOpen, onClose, onSave, editingMagasin, isLoading }) => {
  const [formData, setFormData] = useState({ nom: "", description: "" });
  const [errors, setErrors] = useState({}); // Pour validation

  useEffect(() => {
    if (isOpen) {
      // Reset form et erreurs à l'ouverture
      setErrors({});
      if (editingMagasin) {
        setFormData({
          nom: editingMagasin.nom,
          description: editingMagasin.description || "",
        });
      } else {
        setFormData({ nom: "", description: "" });
      }
    }
  }, [editingMagasin, isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.nom.trim()) newErrors.nom = "Le nom du magasin est obligatoire.";
    if (formData.nom.length < 3) newErrors.nom = "Le nom doit contenir au moins 3 caractères.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 transition-opacity">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h2 className="text-lg font-bold text-slate-800">
            {editingMagasin ? "Modifier le Magasin" : "Nouveau Magasin"}
          </h2>
          <button onClick={onClose} disabled={isLoading} className="text-gray-400 hover:text-gray-600 disabled:opacity-50">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Champ NOM */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom du magasin <span className="text-red-500">*</span></label>
            <input
              type="text"
              placeholder="Ex: Rayon Fruits & Légumes"
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none transition
                ${errors.nom 
                  ? "border-red-300 focus:ring-red-200 bg-red-50" 
                  : "border-gray-300 focus:ring-blue-200 focus:border-blue-500"
                }`}
              value={formData.nom}
              onChange={(e) => {
                setFormData({ ...formData, nom: e.target.value });
                if (errors.nom) setErrors({ ...errors, nom: null }); // Clear error on type
              }}
              disabled={isLoading}
            />
            {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
          </div>

          {/* Champ DESCRIPTION */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description <span className="text-gray-400 font-normal">(Optionnel)</span></label>
            <textarea
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-200 focus:border-blue-500 focus:outline-none transition resize-none"
              rows="3"
              placeholder="Détails sur ce rayon..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              disabled={isLoading}
            />
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-3 pt-4">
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
              className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center gap-2 disabled:bg-blue-400"
            >
              {isLoading && <Loader2 size={16} className="animate-spin" />}
              {isLoading ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MagasinFormModal;