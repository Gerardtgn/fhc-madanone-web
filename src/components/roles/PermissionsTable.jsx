import React from 'react';

const PermissionsTable = ({ roles, permissions, permissionsState, onCheckboxChange }) => {
  return (
    <div className="w-full overflow-x-auto rounded-lg shadow-md border border-gray-200">
      <table className="min-w-full text-sm text-gray-700">
        
        {/* En-tête */}
        <thead className="bg-gray-100 sticky top-0 z-10">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-gray-300">
              Permissions
            </th>

            {roles.map(role => (
              <th
                key={role.id}
                className="px-4 py-3 text-center font-semibold text-gray-700 border-b border-gray-300"
              >
                <div className="flex flex-col items-center gap-1">
                  <span>{role.name}</span>

                  {role.name === 'admin' && (
                    <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-[2px] rounded-full">
                      Toutes
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        {/* Corps du tableau */}
        <tbody>
          {permissions.map((permission, index) => (
            <tr 
              key={permission.id}
              className={`transition ${
                index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              } hover:bg-blue-50`}
            >
              {/* Label de la permission */}
              <td className="px-4 py-3 border-b border-gray-200 font-medium text-gray-800">
                {permission.label} {/* <- IMPORTANT */}
              </td>

              {/* Cases à cocher */}
              {roles.map(role => (
                <td
                  key={`${role.id}-${permission.id}`}
                  className="px-4 py-3 text-center border-b border-gray-200"
                >
                  <input
                    type="checkbox"
                    checked={permissionsState[role.id]?.[permission.id] || false}
                    onChange={() => onCheckboxChange(role, permission.id)}
                    disabled={role.name === 'admin'}
                    className={`
                      w-5 h-5 cursor-pointer rounded
                      transition-transform duration-200
                      ${role.name === "admin"
                        ? "opacity-50 cursor-not-allowed" 
                        : "accent-blue-600 hover:scale-110"
                      }
                    `}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PermissionsTable;
