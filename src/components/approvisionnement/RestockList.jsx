import {
  PackagePlus,
  Trash2,
  CheckCircle,
  Edit3,
} from "lucide-react";
import Button from '../approvisionnement/Button';
import TableInput from "./TableInput";


const RestockList = ({
  restockItems,
  onUpdateItem,
  onRemoveItem,
  onValidate,
  isSubmitting,
}) => {
  const GRID = "lg:grid lg:grid-cols-[2fr_90px_90px_90px_90px_100px_80px_40px] lg:gap-3";

  const totalQty = restockItems.reduce(
    (sum, item) => sum + (Number(item.quantite_ajout) || 0),
    0
  );

  const change = (id, field, value) => {
    const final =
      ["prix_unitaire", "prix_moyen", "prix_gros", "prix_achat", "quantite_ajout"].includes(field)
        ? value === ""
          ? ""
          : Number(value)
        : value;

    onUpdateItem(id, field, final);
  };

  return (
    <div className="p-4 flex flex-col h-full bg-gray-50">

      {/* Header */}
      <div className="px-6 py-5 rounded-xl border border-blue-400 ring-2 bg-white flex justify-between items-center shadow-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 shadow-sm hidden sm:block">
            <Edit3 className="w-6 h-6 text-blue-600" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-800">Saisie & Modification</h2>
            <p className="text-sm text-gray-500">Éditez les prix et ajoutez le stock</p>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-[10px] font-bold uppercase text-gray-400 mb-1 tracking-wider">
            Panier
          </span>
          <div className="flex items-center bg-blue-600 text-white pl-3 pr-1 py-1 rounded-full shadow">
            <span className="text-sm font-bold mr-2">{restockItems.length}</span>
            <span className="bg-white/20 p-1 rounded-full">
              <PackagePlus className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>

      {/* En-tête Desktop */}
      {restockItems.length > 0 && (
        <div
          className={`hidden lg:grid ${GRID} mt-3 px-4 py-3 bg-gray-100 border-b text-xs font-bold text-gray-600 uppercase`}
        >
          <div>Article</div>
          <div>P. Ach</div>
          <div>P. Unit</div>
          <div>P. Moy</div>
          <div>P. Gros</div>
          <div>+ Ajout</div>
          <div>Total</div>
          <div>Action</div>
        </div>
      )}

      {/* LISTE */}
      <div className="flex-1 overflow-y-auto p-2 space-y-3">
        {restockItems.map((item) => (
          <div
            key={item.id}
            className={`bg-white border border-gray-200 rounded-lg shadow-sm p-3 ${GRID}`}
          >
            <TableInput
              value={item.nom}
              onChange={(e) => change(item.id, "nom", e.target.value)}
            />

            <TableInput
              type="number"
              value={item.prix_achat}
              onChange={(e) => change(item.id, "prix_achat", e.target.value)}
            />

            <TableInput
              type="number"
              value={item.prix_unitaire}
              onChange={(e) => change(item.id, "prix_unitaire", e.target.value)}
            />

            <TableInput
              type="number"
              value={item.prix_moyen}
              onChange={(e) => change(item.id, "prix_moyen", e.target.value)}
            />

            <TableInput
              type="number"
              value={item.prix_gros}
              onChange={(e) => change(item.id, "prix_gros", e.target.value)}
            />

            {/* AJOUT */}
            <input
              type="number"
              min={1}
              value={item.quantite_ajout === 0 ? "" : item.quantite_ajout}
              onChange={(e) => change(item.id, "quantite_ajout", e.target.value)}
              className="px-2 py-1.5 border border-blue-300 bg-blue-50 text-blue-800 rounded text-sm font-bold"
            />

            {/* TOTAL */}
            <div className="flex items-center justify-center text-green-600 font-bold text-sm">
              {(item.stock_initial || 0) + (Number(item.quantite_ajout) || 0)}
            </div>

            {/* ACTION */}
            <button
              onClick={() => onRemoveItem(item.id)}
              className="p-2 text-gray-400 hover:text-red-600"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="p-4 border-t bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between">
          <div className="bg-gray-50 px-4 py-2 rounded-lg border text-sm">
            Total pièces :
            <span className="font-bold text-blue-600 text-lg ml-2">+{totalQty}</span>
          </div>

          <Button
            onClick={onValidate}
            disabled={restockItems.length === 0}
            isLoading={isSubmitting}
            variant="success"
            className="min-w-[220px]"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Valider
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RestockList;