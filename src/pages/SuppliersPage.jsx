import { useState, useEffect } from 'react';
import { Plus, AlertTriangle, Edit, Trash, Phone, Mail, MapPin } from 'lucide-react';
import fournisseurService from '../services/fournisseurService';
import DeleteConfirmModal from '../components/suppliers/DeleteConfirmModal';
import SupplierFormModal from '../components/suppliers/SupplierFormModal';
import SupplierTable from '../components/suppliers/SupplierTable';
import SuccessMessage from "../components/common/SuccessMessage";
import ErrorMessage from "../components/common/ErrorMessage";


// Page principale
const SuppliersPage = () => {
  const [suppliers, setSuppliers] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, supplier: null });
  const [alert, setAlert] = useState(null);
  const [errorTitle, setErrorTitle] = useState(null);
  const [alertSuccess, setAlertSuccess] = useState(null);
  const [successTitle, setSuccessTitle] = useState(null);



  useEffect(() => {
  loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    try {
      const response = await fournisseurService.getAll();
      setSuppliers(response.data);
    } catch (error) {
      console.error("Erreur chargement fournisseurs", error);
    }
  };

  const handleSaveSupplier = async (data) => {
  try {
    if (editingSupplier) {
      await fournisseurService.update(editingSupplier.id, data);
      setSuccessTitle('Succès');
      setAlertSuccess("Fournisseur modifié avec succès !");
    } else {
      await fournisseurService.create(data);
      setSuccessTitle('Succès');
      setAlertSuccess("Fournisseur ajouté avec succès !");
    }

    loadSuppliers();
    setIsModalOpen(false);
  } catch (e) {
    console.error(e);
    setErrorTitle('Echec');
    setAlert("Echec de l'opération.");
  }
};


  const handleEditSupplier = (supplier) => {
    setEditingSupplier(supplier);
    setIsModalOpen(true);
  };

  const handleDeleteSupplier = (supplierId) => {
    const supplier = suppliers.find(s => s.id === supplierId);
    setDeleteConfirm({ isOpen: true, supplier });
  };

  // const confirmDelete = () => {
  //   if (deleteConfirm.supplier) {
  //     setSuppliers(prev => prev.filter(supplier => supplier.id !== deleteConfirm.supplier.id));
  //     console.log('Fournisseur supprimé:', deleteConfirm.supplier.id);
  //   }
  //   setDeleteConfirm({ isOpen: false, supplier: null });
  // };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSupplier(null);
  };

  const confirmDelete = async () => {
  try {
    await fournisseurService.delete(deleteConfirm.supplier.id);
    alert("Fournisseur supprimé avec succès.");
    loadSuppliers();
  } catch (error) {
    alert("Erreur lors de la suppression");
  }

  setDeleteConfirm({ isOpen: false, supplier: null });
};

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Gestion des fournisseurs
          </h1>
          <p className="text-gray-600">
            Gérez les fournisseurs de votre supermarché
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-6">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
          >
            <Plus size={20} />
            Ajouter un fournisseur
          </button>
        </div>

        <SupplierTable
          suppliers={suppliers}
          onEdit={handleEditSupplier}
          onDelete={handleDeleteSupplier}
        />

        <SupplierFormModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveSupplier}
          editingSupplier={editingSupplier}
        />

        <DeleteConfirmModal
          isOpen={deleteConfirm.isOpen}
          onClose={() => setDeleteConfirm({ isOpen: false, supplier: null })}
          onConfirm={confirmDelete}
          supplierName={deleteConfirm.supplier?.name || ''}
        />
              
        <ErrorMessage title={errorTitle} message={alert} onClose={() => setAlert(null)} />
        <SuccessMessage title={successTitle} message={alertSuccess} onClose={() => setAlertSuccess(null)} />
        
      </div>
    </div>
  );
};

export default SuppliersPage;