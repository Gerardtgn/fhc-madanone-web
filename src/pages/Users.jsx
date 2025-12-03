import { useEffect, useState } from 'react';
import { Plus, AlertTriangle } from 'lucide-react';
import ExportButtons from '../components/users/ExportButtons';
import UserFormModal from '../components/users/UserFormModal';
import UserTable from '../components/users/UserTable';
import userService from '../services/userService';
import SuccessMessage from "../components/common/SuccessMessage";
import ErrorMessage from "../components/common/ErrorMessage";

// Modal de confirmation de suppression
const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, userName }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-red-100 rounded-full">
            <AlertTriangle size={24} className="text-red-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Confirmer la suppression</h2>
        </div>

        <p className="text-gray-600 mb-6">
          Êtes-vous sûr de vouloir supprimer l'utilisateur <span className="font-semibold">{userName}</span> ? 
          Cette action est irréversible.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

const UsersPage = () => {
  // Données statiques initiales
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await userService.getAll();
      console.log(response.data);
      setUsers(response.data);
    } catch (error) {
      alert("Erreur lors de la récupération des utilisateurs");
    }
  
  }
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, user: null });
  const [alert, setAlert] = useState(null);
  const [errorTitle, setErrorTitle] = useState(null);
  const [alertSuccess, setAlertSuccess] = useState(null);
  const [successTitle, setSuccessTitle] = useState(null);
  

  useEffect(() => {
    fetchUsers();
  }, []);

  // Ajouter ou modifier un utilisateur
  const handleSaveUser = async (userData) => {
    if (editingUser) {
      // Mode modification
      try{
      await userService.update(editingUser.id, userData);
      setSuccessTitle('Succès');
      setAlertSuccess("Utilisateur modifié avec succès !");
      } catch (error) {
        setErrorTitle('Echec');
        setAlert("Echec de la modification de l'utilisateur!");
      }
    } else {
      // Mode ajout
      try{
      await userService.create(userData);
      setSuccessTitle('Succès');
      setAlertSuccess("Utilisateur ajouté avec succès !");
      } catch (error) {
        setErrorTitle('Echec');
        setAlert("Echec de l'ajout de l'utilisateur!");
      }
    }
    setEditingUser(null);
  };

  // Ouvrir le modal pour modifier un utilisateur
  const handleEditUser = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  // Ouvrir le modal de confirmation de suppression
  const handleDeleteUser = (userId) => {
    const user = users.find(u => u.id === userId);
    setDeleteConfirm({ isOpen: true, user });
  };

  // Confirmer la suppression
  const confirmDelete = () => {
    if (deleteConfirm.user) {
      setUsers(prev => prev.filter(user => user.id !== deleteConfirm.user.id));
      console.log('Utilisateur supprimé:', deleteConfirm.user.id);
    }
    setDeleteConfirm({ isOpen: false, user: null });
  };

  // Bloquer/Restaurer un utilisateur
  const handleToggleStatus = (userId) => {
    try{
      userService.changeStatus(userId);
      setSuccessTitle('Succès');
      setAlertSuccess("Status de l'utilisateur modifié avec succès !");
    }
    catch(error){
      setErrorTitle('Echec');
      setAlert("Echec du changement de statut de l'utilisateur!");
    }
  };

  // Fermer le modal et réinitialiser l'utilisateur en édition
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Gestion des utilisateurs
          </h1>
          <p className="text-gray-600">
            Gérez les comptes utilisateurs de votre supermarché
          </p>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-6">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
          >
            <Plus size={20} />
            Ajouter un utilisateur
          </button>
          
        </div>

        {/* Users Table */}
        <UserTable
          users={users}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
          onToggleStatus={handleToggleStatus}
        />

        {/* User Form Modal (Add/Edit) */}
        <UserFormModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveUser}
          editingUser={editingUser}
        />

        {/* Delete Confirmation Modal */}
        <DeleteConfirmModal
          isOpen={deleteConfirm.isOpen}
          onClose={() => setDeleteConfirm({ isOpen: false, user: null })}
          onConfirm={confirmDelete}
          userName={deleteConfirm.user ? `${deleteConfirm.user.firstName} ${deleteConfirm.user.lastName}` : ''}
        />
        <ErrorMessage title={errorTitle} message={alert} onClose={() => setAlert(null)} />
        <SuccessMessage title={successTitle} message={alertSuccess} onClose={() => setAlertSuccess(null)} />
      </div>
    </div>
  );
};

export default UsersPage;