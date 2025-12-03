import React from "react";

const RoleModal = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  value,
  setValue
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-md">
        
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          {title}
        </h2>

        <input
          type="text"
          placeholder="Nom du rôle"
          className="border border-gray-300 rounded-lg px-3 py-2 w-full mb-4"
          value={value}
          onChange={e => setValue(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
            onClick={onClose}
          >
            Annuler
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            onClick={onSubmit}
          >
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleModal;
