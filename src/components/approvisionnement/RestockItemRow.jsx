import React from 'react';
import { Trash2 } from 'lucide-react';

const RestockItemRow = ({ item, onUpdateQuantity, onRemoveItem }) => {
  const { product, newQuantity } = item;

  const handleQuantityChange = (e) => {
    // Permet de vider le champ (sera traité comme 0 par le parent)
    const value = e.target.value === '' ? '' : parseInt(e.target.value, 10);
    
    // On n'envoie que des valeurs valides (ou une chaîne vide)
    if (value === '' || (!isNaN(value) && value >= 0)) {
      onUpdateQuantity(product.id, value === '' ? 0 : value);
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="font-semibold text-lg">{product.name}</p>
          <p className="text-sm text-gray-600">
            Stock actuel : <span className="font-bold">{product.stock}</span>
          </p>
        </div>
        <button 
          onClick={() => onRemoveItem(product.id)}
          className="text-red-600 hover:text-red-800 p-1"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      
      <div>
        <label 
          htmlFor={`qty_${product.id}`} 
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Quantité achetée (à ajouter)
        </label>
        <input
          type="number"
          id={`qty_${product.id}`}
          value={newQuantity === 0 ? '' : newQuantity} // Affiche vide si 0 pour une meilleure UX
          onChange={handleQuantityChange}
          min="0"
          placeholder="ex: 100"
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
};

export default RestockItemRow;