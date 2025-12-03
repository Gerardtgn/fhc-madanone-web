import { useState, useEffect } from 'react';
import PermissionsTable from '../components/roles/PermissionsTable';
import RolesCrudTable from '../components/roles/RolesCrudtable';
import ErrorMessage from '../components/common/ErrorMessage';
import SuccessMessage from '../components/common/SuccessMessage';
import roleService from '../services/roleService';
import DeleteConfirmModal from '../components/common/DeleteConfirmModal';

const RolesPermissionsPage = () => {

  const [permissionsState, setPermissionsState] = useState({});
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [alert, setAlert] = useState(null);
  const [errorTitle, setErrorTitle] = useState(null);
  const [alertSuccess, setAlertSuccess] = useState(null);
  const [successTitle, setSuccessTitle] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  

  useEffect(() => {
    async function loadData() {
      const rolesRes = await roleService.getAll();
      const permissionsRes = await roleService.getAllPermissions();

      setRoles(rolesRes.data);
      setPermissions(permissionsRes.data);

      const initial = {};

      rolesRes.data.forEach(role => {
        initial[role.id] = {};

        permissionsRes.data.forEach(p => {
          // ADMIN a tout + non modifiable
          if (role.name === "admin") {
            initial[role.id][p.id] = true;
          } else {
            initial[role.id][p.id] =
              role.permissions.some(rp => rp.id === p.id);
          }
        });
      });

      setPermissionsState(initial);
    }

    loadData();
  }, []);

  // Gestion du toggle
  const handleCheckboxChange = (role, permissionId) => {
    if (role.name === "admin") return;

    setPermissionsState(prev => ({
      ...prev,
      [role.id]: {
        ...prev[role.id],
        [permissionId]: !prev[role.id][permissionId]
      }
    }));
  };

  // Sauvegarde
  const handleUpdate = async () => {
    try{
    for (const roleId of Object.keys(permissionsState)) {
      const enabledPermissions = Object.keys(permissionsState[roleId])
        .filter(permId => permissionsState[roleId][permId])
        .map(Number);

      await roleService.updateRolePermissions(roleId, enabledPermissions);
    }

      setSuccessTitle('Succès');
      setAlertSuccess('Permissions mises à jour avec succès.');
  }catch(error){
    setErrorTitle('Echec');
    setAlert('Echec de mise à jour des permissions.');
  }
  };

  // CREATE ROLE
const handleCreateRole = async (name) => {
  try{
  await roleService.create({ name });
  setSuccessTitle('Succès');
  setAlertSuccess('Role ajouté avec succès.');
  window.location.reload();
  }catch(error){
    setErrorTitle('Echec');
    setAlert('Le role n\'a pu être créé.');
  }
};

// UPDATE ROLE
const handleUpdateRole = async (id, name) => {
  try{
  await roleService.update(id, { name });
  setSuccessTitle('Succès');
  setAlertSuccess('Role modifié avec succès.');
  window.location.reload();
}catch(error){
  setErrorTitle('Echec');
  setAlert('Le role n\'a pu être modifié');
}
};

// DELETE ROLE
const handleDeleteRole = async (id) => {
  if (!confirm("Voulez-vous vraiment supprimer ce rôle ?")) return;

try {
    await roleService.delete(id);
    setSuccessTitle('Succès');
    setAlertSuccess('Role supprimé avec succès.');
    window.location.reload();

} catch (error) {

    if (error.response && error.response.status === 403) {
        // Message envoyé par ton backend
        const msg = error.response.data.message || "Vous ne pouvez pas supprimer ce rôle car un utilisateur le possède.";
        setErrorTitle('Echec');
        setAlert(msg);
        return;
    }

    setErrorTitle('Erreur');
    setAlert('Erreur lors de la suppression du rôle.');
}

};

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <SuccessMessage title={successTitle} message={alertSuccess} onClose={() => setAlertSuccess(null)} />
      <ErrorMessage title={errorTitle} message={alert} onClose={()=> setAlert(null)} />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {setIsDeleteModalOpen(false); }}
        onConfirm={handleDeleteRole}

      />
      <DeleteConfirmModal />
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Gestion des Rôles et Permissions
          </h1>

          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> L'administrateur possède tous les privilèges (non modifiables).
            </p>
          </div>

          <PermissionsTable
            roles={roles}
            permissions={permissions}
            permissionsState={permissionsState}
            onCheckboxChange={handleCheckboxChange}
          />

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleUpdate}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
            >
              Mettre à jour
            </button>
          </div>
        </div>

        <RolesCrudTable
          roles={roles}
          onCreate={handleCreateRole}
          onUpdate={handleUpdateRole}
          onDelete={handleDeleteRole}
        />




      </div>
    </div>
  );
};

export default RolesPermissionsPage;
