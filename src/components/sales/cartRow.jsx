import { Tag, Trash2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const getSystemPrice = (product, quantity) => {
  if (quantity >= product.quantite_gros) return product.prix_gros;
  if (quantity >= product.quantite_moyenne) return product.prix_moyen;
  return product.prix_unitaire;
};

const getPriceLabel = (product, quantity) => {
  if (quantity >= product.quantite_gros) return { label: 'Gros', color: 'text-purple-600 bg-purple-100' };
  if (quantity >= product.quantite_moyenne) return { label: 'D.Gros', color: 'text-blue-600 bg-blue-100' };
  return { label: 'Détail', color: 'text-gray-600 bg-gray-100' };
};

const formatPrice = (price) => {
  if (typeof price !== 'number' || isNaN(price)) return '0';
  return price.toLocaleString('fr-FR', { minimumFractionDigits: 0 });
};

const CartRow = ({ item, updateQuantity, updatePrice, removeItem }) => {
  const { product, quantity, negotiatedPrice } = item;
  
  const systemPrice = getSystemPrice(product, quantity);
  const tierInfo = getPriceLabel(product, quantity);
  
  const effectiveUnitPrice = negotiatedPrice !== null && negotiatedPrice !== "" 
      ? parseFloat(negotiatedPrice) 
      : systemPrice;

  const totalRow = effectiveUnitPrice * quantity;

  const {auth, hasPermission} = useAuth();
  return (
    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm mb-2 group hover:border-blue-200 transition-all">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-bold text-gray-800 text-sm">{product.nom}</h4>
          <span className={`text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold ${tierInfo.color}`}>
            {tierInfo.label}
          </span>
        </div>
        <button onClick={() => removeItem(product.id)} className="text-gray-300 hover:text-red-500 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-end gap-3">
        {/* Quantité */}
        <div className="w-20">
          <label className="text-[10px] text-gray-500 font-semibold block mb-1">Qté</label>
          <input 
            type="number" 
            min="1"
            max={product.stock_actuel}
            value={quantity}
            onChange={(e) => updateQuantity(product.id, parseInt(e.target.value))}
            className="w-full p-1.5 text-center text-sm font-bold bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Prix Réel (Négocié) */}
        <div className="flex-1">
          <label className="text-[10px] text-gray-500 font-semibold mb-1 flex justify-between">
            <span>P.U Réel</span>
          </label>
          <div className="relative">
            <input 
              type="number"
              disabled={!hasPermission('Modifier un article')}
              placeholder={Number(systemPrice)}
              value={negotiatedPrice || ''}
              onChange={(e) => updatePrice(product.id, e.target.value)}
              className={`w-full p-1.5 pl-2 pr-2 text-right text-sm font-bold border rounded-lg outline-none focus:ring-2
                ${negotiatedPrice ? 'bg-orange-50 border-orange-300 text-orange-700' : 'bg-white border-gray-200 text-gray-700'}
              `}
            />
            {negotiatedPrice && (
              <div className="absolute left-0 top-0 bottom-0 flex items-center pl-2">
                <Tag className="w-3 h-3 text-orange-400" />
              </div>
            )}
          </div>
        </div>

        {/* Total Ligne */}
        <div className="w-24 text-right">
          <label className="text-[10px] text-gray-500 font-semibold block mb-1">Total</label>
          <div className="text-sm font-black text-gray-800 py-1.5">
            {formatPrice(totalRow)}
          </div>
        </div>
      </div>
    </div>
  );
};
export default CartRow;