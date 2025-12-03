import { TrendingUp } from "lucide-react";
import { useMemo } from "react";

const HistoriqueSummary = ({ sales }) => {
  const totalRevenue = useMemo(() => {
    return sales.reduce((acc, sale) => acc + Number(sale.montant_total), 0);
  }, [sales]);

  const totalAIB = useMemo(() => {
    return sales.reduce((acc, sale) => acc + Number(sale.aib_montant || 0), 0);
  }, [sales]);

  const countSales = sales.length;

  return (
    <div className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-xl shadow-lg p-6 mb-6 text-white flex flex-col md:flex-row justify-between items-center gap-6">
      
      {/* Total CA */}
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
          <TrendingUp className="w-8 h-8 text-white" />
        </div>
        <div>
          <p className="text-blue-100 text-sm font-medium uppercase tracking-wide">Chiffre d'Affaires (Filtres appliqués)</p>
          <h2 className="text-3xl font-black tracking-tight">{totalRevenue.toLocaleString()} <span className="text-lg font-normal opacity-80">FCFA</span></h2>
        </div>
      </div>

      {/* Détails secondaires */}
      <div className="flex gap-8 border-t md:border-t-0 md:border-l border-blue-500 pt-4 md:pt-0 md:pl-8 w-full md:w-auto justify-between md:justify-start">
        <div>
          <p className="text-blue-200 text-xs mb-1">Nombre de ventes</p>
          <p className="text-xl font-bold">{countSales}</p>
        </div>
        <div>
          <p className="text-blue-200 text-xs mb-1">Total AIB Collecté</p>
          <p className="text-xl font-bold">{totalAIB.toLocaleString()} F</p>
        </div>
      </div>
    </div>
  );
};

export default HistoriqueSummary;