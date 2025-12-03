import { useState } from "react";
import RoleModal from "./RoleModal";


const RolesCrudTable = ({ roles, onCreate, onUpdate, onDelete }) => {
  const [newRoleName, setNewRoleName] = useState("");
  const [editingRole, setEditingRole] = useState(null);
  const [editName, setEditName] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [roleValue, setRoleValue] = useState("");
  const [editingId, setEditingId] = useState(null);


  return (
    <div className="mt-10 w-full overflow-x-auto rounded-lg border border-gray-200 shadow-md p-4 bg-white">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Gestion des Rôles
      </h2>

      {/* Table */}
      <table className="min-w-full text-sm text-gray-700">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left font-semibold">rôle</th>
            <th className="px-4 py-3 text-center font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody>
          {roles.map(role => (
            <tr
              key={role.id}
              className="border-b hover:bg-gray-50"
            >
              <td className="px-4 py-3 font-medium">
                {editingRole === role.id ? (
                  <input
                    className="border rounded px-2 py-1 w-full"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                  />
                ) : (
                  role.name
                )}
              </td>

              <td className="px-4 py-3 text-center flex items-center gap-3 justify-center">
                
                {/* EDIT BUTTON */}
                {role.name !== "admin" && (
                  editingRole === role.id ? (
                    <button
                      className="px-3 py-1 bg-blue-600 text-white rounded-md"
                      onClick={() => {
                        onUpdate(role.id, editName);
                        setEditingRole(null);
                      }}
                    >
                      Enregistrer
                    </button>
                  ) : (
                    <button
                    className="px-3 py-1 bg-yellow-500 text-white rounded-md"
                    onClick={() => {
                        setEditingId(role.id);
                        setRoleValue(role.name);
                        setModalTitle("Modifier le rôle");
                        setModalOpen(true);
                    }}
                    >
                        Modifier
                        </button>
                )
                )}

                {/* DELETE BUTTON */}
                {role.name !== "admin" && (
                  <button
                    className="px-3 py-1 bg-red-600 text-white rounded-md"
                    onClick={() => onDelete(role.id)}
                  >
                    Supprimer
                  </button>
                )}

                {role.name === "admin" && (
                  <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                    Protégé
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* CREATE NEW ROLE */}
      <div className="mt-6 flex items-center gap-3">

        <button
            className="px-4 py-2 bg-green-600 text-white rounded-md"
            onClick={() => {
                setEditingId(null);
                setRoleValue("");
                setModalTitle("Créer un rôle");
                setModalOpen(true);
            }}
            >
            Ajouter
            </button>
      </div>
      <RoleModal
  isOpen={modalOpen}
  title={modalTitle}
  value={roleValue}
  setValue={setRoleValue}
  onClose={() => setModalOpen(false)}
  onSubmit={() => {
    if (!roleValue.trim()) return;

    if (editingId) {
      onUpdate(editingId, roleValue);
    } else {
      onCreate(roleValue);
    }

    setModalOpen(false);
  }}
/>
    </div>

    
  );
};




export default RolesCrudTable;
