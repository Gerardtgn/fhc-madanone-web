import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Package,
  Loader2,

} from "lucide-react";



const ProductListSearch = ({
  allProducts,
  onSelectProduct,
  restockItems,
  onBarcodeMatch,
  isLoading

}) => {
const [searchTerm, setSearchTerm] = useState("");

  /* ---------------------------------------------------------------- */
  /* CORRECTION : Gestion du scan code barre via useEffect            */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    if (!searchTerm) return;

    // On cherche la correspondance exacte
    const match = allProducts.find((p) => p.code_barre === searchTerm);

    if (match) {
      // On vérifie si l'item n'est pas déjà dans la liste (props restockItems)
      const alreadyExists = restockItems.some((i) => i.id === match.id);
      
      if (!alreadyExists) {
        onBarcodeMatch(match);
        setSearchTerm(""); // Reset du champ après ajout
      } else {
        // Optionnel : Si l'item existe déjà, on vide juste le champ 
        // pour éviter que l'utilisateur ne reste bloqué
        setSearchTerm(""); 
      }
    }
  }, [searchTerm, allProducts, restockItems, onBarcodeMatch]);

  /* ---------------------------------------------------------------- */
  /* Filtrage pur pour l'affichage (sans effets de bord)              */
  /* ---------------------------------------------------------------- */
  const filteredProducts = useMemo(() => {
    if (!searchTerm) return allProducts;
    const t = searchTerm.toLowerCase();

    return allProducts.filter(
      (p) =>
        p.nom.toLowerCase().includes(t) ||
        (p.code_barre && p.code_barre.includes(t))
    );
  }, [searchTerm, allProducts]);

  const isSelected = (p) => restockItems.some((item) => item.id === p.id);
  return (
    <div className="flex flex-col h-full bg-gray-50 shadow-[4px_0_24px_rgba(0,0,0,0.05)]">
      {/* Header bleu collé */}
      <div className="p-4 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 border-b border-blue-900 rounded-none shadow-md">
        <h2 className="text-sm text-white font-bold uppercase tracking-wider flex items-center gap-2 mb-3">
          <span className="bg-white p-1.5 rounded-md">
            <Package className="w-4 h-4 text-blue-600" />
          </span>
          Catalogue
        </h2>

        <div className="relative">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher (Nom, Code barre)..."
            className="w-full pl-10 pr-3 py-2.5 text-sm bg-white border border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-800"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
        </div>
      </div>

      {/* Liste */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-900 text-white text-xs uppercase">
              <th className="px-4 py-3">Article</th>
              <th className="px-3 py-3 text-center">Stock</th>
            </tr>
          </thead>

          { isLoading?
            <div className="py-20 flex flex-col items-center justify-center text-blue-600">
              <Loader2 className="w-8 h-8 animate-spin mb-3" />
              <p className="font-medium">Chargement des artices...</p>
            </div>
            :
            <tbody className="divide-y divide-gray-100">
            {filteredProducts.map((p) => {
              const selected = isSelected(p);

              return (
                <tr
                  key={p.id}
                  onClick={() => !selected && onSelectProduct(p)}
                  className={`cursor-pointer transition-all text-xs ${
                    selected
                      ? "bg-blue-50 opacity-60 cursor-default"
                      : "hover:bg-blue-50"
                  }`}
                >
                  <td className="px-4 py-2 text-gray-700">
                    <div className="font-semibold text-[16px]">{p.nom}</div>

                    <div className="text-[12px] text-gray-500 mt-0.5">
                      {p.code_barre}
                      {" | "}
                      {(p.famille?.nom || "").slice(0, 12)}
                    </div>
                  </td>

                  <td className="px-3 text-center">
                    <span
                      className={`px-2 py-1 rounded text-[11px] font-bold ${
                        p.stock_actuel > 0
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {p.stock_actuel}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
}
        </table>
      </div>
    </div>
  );
};

export default ProductListSearch;