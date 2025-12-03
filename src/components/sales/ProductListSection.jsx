import { useMemo, useState } from "react";
import { Package, Search, Barcode, Loader2, TrendingUp } from "lucide-react";

const ProductListSection = ({ onAddToCart, cartItems, products, isLoading }) => {
  const [searchName, setSearchName] = useState('');
  const [searchBarcode, setSearchBarcode] = useState('');

  const handleBarcodeChange = (e) => {
    const value = e.target.value;
    setSearchBarcode(value);

    const product = products.find(p => p.code_barre === value);
    if (product) {
      onAddToCart(product);
      setSearchBarcode('');
    }
  };

  const filteredProducts = useMemo(() => {
    let filtered = products;
    if (searchName) {
      filtered = filtered.filter(p => p.nom.toLowerCase().includes(searchName.toLowerCase()));
    }
    return filtered;
  }, [searchName, products]);

  const getStockStatus = (product) => {
    const inCart = cartItems.find(item => item.product.id === product.id);
    const cartQty = inCart ? inCart.quantity : 0;
    return product.stock_actuel - cartQty;
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-gray-300">
      {/* Header avec gradient */}
      <div className="p-6 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 border-b-4 border-blue-800">
        <div className="flex items-center gap-3 text-white mb-4">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
            <Package className="w-6 h-6" />
          </div>
          <h2 className="font-bold text-2xl tracking-tight">Catalogue Produits</h2>
        </div>
        
        {/* Inputs avec bordures foncées */}
        <div className="grid grid-cols-2 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 text-gray-400 w-5 h-5 z-10" />
            <input
              type="text"
              placeholder="Recherche par nom..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border-3 border-gray-400 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all shadow-sm font-medium text-gray-700 placeholder:text-gray-400"
              style={{ borderWidth: '2.5px' }}
            />
          </div>
          <div className="relative">
            <Barcode className="absolute left-3 top-3.5 text-gray-400 w-5 h-5 z-10" />
            <input
              type="text"
              placeholder="Scanner code-barre..."
              value={searchBarcode}
              onChange={handleBarcodeChange}
              className="w-full pl-11 pr-4 py-3 bg-white border-3 border-gray-400 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-200 focus:outline-none transition-all shadow-sm font-medium text-gray-700 placeholder:text-gray-400"
              style={{ borderWidth: '2.5px' }}
            />
          </div>
        </div>
      </div>

      {/* Table Scrollable */}
      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center text-blue-600">
          <Loader2 className="w-10 h-10 animate-spin mb-3" />
          <p className="font-semibold text-lg">Chargement des articles...</p>
        </div>
      ) : (
        <div className="flex-1 overflow-auto">
          <table className="w-full text-sm">
            {/* En-tête moderne avec gradient et ombres */}
            <thead className="sticky top-0 z-10">
              <tr className="bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 text-white shadow-lg">
                <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wider">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    Produit
                  </div>
                </th>
                <th className="px-5 py-4 text-center font-bold text-xs uppercase tracking-wider">
                  <div className="flex items-center justify-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Stock
                  </div>
                </th>
                <th className="px-5 py-4 text-right font-bold text-xs uppercase tracking-wider">
                  Prix Détail
                </th>
                <th className="px-5 py-4 text-right font-bold text-xs uppercase tracking-wider hidden sm:table-cell">
                  Demi-Gros
                </th>
                <th className="px-5 py-4 text-right font-bold text-xs uppercase tracking-wider hidden md:table-cell">
                  Prix Gros
                </th>
              </tr>
              {/* Ligne décorative sous l'en-tête */}
              <tr className="bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500" style={{ height: '3px' }}>
                <th colSpan="5" className="p-0"></th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map((product) => {
                const available = getStockStatus(product);
                const isOOS = available <= 0;

                return (
                  <tr
                    key={product.id}
                    onClick={() => !isOOS && onAddToCart(product)}
                    className={`group transition-all duration-200 ${
                      isOOS 
                        ? 'bg-red-50 opacity-60 cursor-not-allowed' 
                        : 'hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 cursor-pointer hover:shadow-md'
                    }`}
                  >
                    <td className="px-5 py-4 font-semibold text-gray-900">
                      <div className="flex flex-col">
                        <span className="text-base">{product.nom}</span>
                        <span className="text-xs text-gray-500 font-mono mt-1 flex items-center gap-1">
                          <Barcode className="w-3 h-3" />
                          {product.code_barre}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                          available < 10 
                            ? 'bg-gradient-to-r from-red-500 to-red-600 text-white' 
                            : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                        }`}
                      >
                        {available}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right font-bold text-gray-900 text-base">
                      {(Number(product.prix_unitaire)).toFixed(2)} <span className="text-xs text-gray-500">FCFA</span>
                    </td>
                    <td className="px-5 py-4 text-right text-gray-600 font-medium hidden sm:table-cell">
                      {(Number(product.prix_moyen)).toFixed(2)} <span className="text-xs text-gray-400">FCFA</span>
                    </td>
                    <td className="px-5 py-4 text-right text-gray-600 font-medium hidden md:table-cell">
                      {(Number(product.prix_gros)).toFixed(2)} <span className="text-xs text-gray-400">FCFA</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <div className="p-12 text-center text-gray-400">
              <Package className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">Aucun produit trouvé</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default ProductListSection;