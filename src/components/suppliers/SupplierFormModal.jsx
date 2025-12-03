import { useEffect, useState } from "react";

const SupplierFormModal = ({ isOpen, onClose, onSave, editingSupplier }) => {
  const [formData, setFormData] = useState({
    nom: editingSupplier?.nom || "",
    adresse: editingSupplier?.adresse || "",
    contact: editingSupplier?.contact || "",
    produits_vendus: editingSupplier?.produits_vendus || "",
    ifu: editingSupplier?.ifu || ""
  });

  const [errors, setErrors] = useState({});

  // Réinitialiser correctement lors de open/edit
  useEffect(() => {
    if (isOpen) {
      if (editingSupplier) {
        setFormData({
          nom: editingSupplier.nom,
          adresse: editingSupplier.adresse,
          contact: editingSupplier.contact,
          produits_vendus: editingSupplier.produits_vendus,
          ifu: editingSupplier.ifu
        });
      } else {
        setFormData({
          nom: "",
          adresse: "",
          contact: "",
          produits_vendus: "",
          ifu: ""
        });
      }
      setErrors({});
    }
  }, [isOpen, editingSupplier]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!formData.nom.trim()) newErrors.nom = "Le nom est obligatoire";
    if (!formData.adresse.trim()) newErrors.adresse = "L’adresse est obligatoire";
    if (!formData.contact.trim()) newErrors.contact = "Le contact est obligatoire";
    if (!formData.ifu.trim()) newErrors.ifu = "Le numéro IFU est obligatoire";
    if (!formData.produits_vendus.trim()) newErrors.produits_vendus = "Veuillez renseigner les produits vendus";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = () => {
    if (!validate()) return;

    onSave({
      ...formData,
      id: editingSupplier ? editingSupplier.id : undefined,
    });

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-2xl font-bold text-gray-800">
            {editingSupplier ? "Modifier le fournisseur" : "Ajouter un fournisseur"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-4">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Nom */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom du fournisseur *
              </label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg ${
                  errors.nom ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Nom du fournisseur"
              />
              {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
            </div>

            {/* Adresse */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Adresse *
              </label>
              <textarea
                name="adresse"
                value={formData.adresse}
                onChange={handleChange}
                rows="2"
                className={`w-full px-4 py-2 border rounded-lg ${
                  errors.adresse ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Adresse complète"
              />
              {errors.adresse && <p className="text-red-500 text-xs mt-1">{errors.adresse}</p>}
            </div>

            {/* Contact */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact *
              </label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg ${
                  errors.contact ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="+229 XX XX XX XX"
              />
              {errors.contact && <p className="text-red-500 text-xs mt-1">{errors.contact}</p>}
            </div>

            {/* IFU */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Numéro IFU *
              </label>
              <input
                type="text"
                name="ifu"
                value={formData.ifu}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg ${
                  errors.ifu ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Ex : 1234567890123"
              />
              {errors.ifu && <p className="text-red-500 text-xs mt-1">{errors.ifu}</p>}
            </div>

            {/* Produits vendus */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Produits vendus *
              </label>
              <textarea
                name="produits_vendus"
                value={formData.produits_vendus}
                onChange={handleChange}
                rows="3"
                className={`w-full px-4 py-2 border rounded-lg ${
                  errors.produits_vendus ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Liste des produits vendus..."
              />
              {errors.produits_vendus && (
                <p className="text-red-500 text-xs mt-1">{errors.produits_vendus}</p>
              )}
            </div>
          </div>

          {/* Boutons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {editingSupplier ? "Modifier" : "Enregistrer"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
export default SupplierFormModal;