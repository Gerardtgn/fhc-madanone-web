import { useEffect, useState } from "react";
const ClientFormModal = ({ isOpen, onClose, onSave, editingClient }) => {
  const [formData, setFormData] = useState({
    nom: "",
    contact: "",
    ifu: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (editingClient) {
        setFormData({
          nom: editingClient.nom,
          contact: editingClient.contact,
          ifu: editingClient.ifu || "",
        });
      } else {
        setFormData({ nom: "", contact: "", ifu: "" });
      }
      setErrors({});
    }
  }, [isOpen, editingClient]);

  const validate = () => {
    const e = {};
    if (!formData.nom.trim()) e.nom = "Le nom est obligatoire";
    if (!formData.contact.trim()) e.contact = "Le contact est obligatoire";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
        <h2 className="text-2xl font-bold mb-4">
          {editingClient ? "Modifier un client" : "Ajouter un client"}
        </h2>

        <div className="space-y-4">
          {/* NOM */}
          <div>
            <label className="block text-sm font-medium mb-1">Nom *</label>
            <input
              name="nom"
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg ${
                errors.nom ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Nom complet"
            />
            {errors.nom && <p className="text-red-500 text-xs">{errors.nom}</p>}
          </div>

          {/* CONTACT */}
          <div>
            <label className="block text-sm font-medium mb-1">Contact *</label>
            <input
              name="contact"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg ${
                errors.contact ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="+229 96 00 00 00"
            />
            {errors.contact && <p className="text-red-500 text-xs">{errors.contact}</p>}
          </div>

          {/* IFU */}
          <div>
            <label className="block text-sm font-medium mb-1">Numéro IFU (optionnel)</label>
            <input
              name="ifu"
              value={formData.ifu}
              onChange={(e) => setFormData({ ...formData, ifu: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="0123456789012"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {editingClient ? "Modifier" : "Enregistrer"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientFormModal;