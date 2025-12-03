import React from 'react';
import { X } from 'lucide-react';
import  Button  from '../common/Button'; 

const ConfirmRestockModal = ({ isOpen, onClose, onConfirm, itemCount }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Confirmer l'Approvisionnement</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <p className="mb-6 text-gray-700">
          Voulez-vous vraiment ajouter les nouvelles quantités pour 
          <strong className="mx-1">{itemCount}</strong> 
          produit(s) au stock ? Cette action est irréversible.
        </p>
        
        <div className="flex justify-end space-x-3">
          <Button 
            onClick={onClose}
            variant="secondary"
          >
            Annuler
          </Button>
          
          <Button 
            onClick={onConfirm}
            variant="success"
          >
            Confirmer et Mettre à jour
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmRestockModal;