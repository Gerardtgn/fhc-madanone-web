import React, { useState, useEffect, useRef } from 'react';
import { MoreVertical, Edit, Lock, Unlock, Trash } from 'lucide-react';


const UserTable = ({ users, onEdit, onDelete, onToggleStatus }) => {
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);

  //gestion des couleurs
  const statusColors = {
    actif : 'bg-green-100 text-green-700',
    notActif: 'bg-red-100 text-red-700'
  };

  const roleColors = {
    admin :'bg-purple-100 text-purple-700',
    assistant: 'bg-blue-100 text-blue-700'
  };

  // Fermer le menu au clic extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenuId(null);
      }
    };

    if (openMenuId !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenuId]);

  // Toggle du menu d'actions
  const toggleMenu = (userId) => {
    setOpenMenuId(openMenuId === userId ? null : userId);
  };

  // Gestion des actions
  const handleAction = (action, user) => {
    setOpenMenuId(null);
    switch (action) {
      case 'edit':
        onEdit(user);
        break;
      case 'delete':
        onDelete(user.id);
        break;
      case 'toggleStatus':
        onToggleStatus(user.id);
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Nom
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Prenom
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Username
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Rôle
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Statut
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {user.nom}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {user.prenom}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {user.username}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    user.role === 'admin' 
                      ? roleColors['admin']
                      : roleColors['assistant']
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    user.status
                      ? statusColors['actif']
                      : statusColors['notActif']
                  }`}>
                    {user.status? 'Actif' : 'Bloqué'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm relative">
                  <button
                    onClick={() => toggleMenu(user.id)}
                    className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    <MoreVertical size={20} className="text-gray-600" />
                  </button>

                  {/* Dropdown Menu */}
                  {openMenuId === user.id && (
                    <div
                      ref={menuRef}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-10"
                    >
                      <button
                        onClick={() => handleAction('edit', user)}
                        className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
                      >
                        <Edit size={16} className="text-blue-600" />
                        Modifier
                      </button>
                      {
                        user.role !== 'admin' &&
                      <>
                      <button
                        onClick={() => handleAction('toggleStatus', user)}
                        className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
                      >
                        {user.status  ? (
                          <>
                            <Lock size={16} className="text-orange-600" />
                            Bloquer
                          </>
                        ) : (
                          <>
                            <Unlock size={16} className="text-green-600" />
                            Restaurer
                          </>
                        )}
                      </button>
                      {/* <button
                        onClick={() => handleAction('delete', user)}
                        className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors rounded-b-lg"
                      >
                        <Trash size={16} />
                        Supprimer
                      </button>  */}
                      </>
                  }
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Message si aucun utilisateur */}
      {users.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Aucun utilisateur trouvé
        </div>
      )}
    </div>
  );
};
export default UserTable;