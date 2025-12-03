import { AlertCircle, Eye, FileText, ChevronLeft, ChevronRight } from "lucide-react";
const HistoriqueTable = ({ sales, onViewInvoice, }) => {
  return (

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Date & Heure</th>
              <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Référence</th>
              <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Client</th>
              <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Vendeur</th>
              <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">AIB</th>
              <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Montant Total</th>
              <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sales.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-400">
                    <AlertCircle className="w-12 h-12 mb-3 opacity-20" />
                    <p className="text-base font-medium">Aucune vente trouvée pour cette période.</p>
                    <p className="text-sm">Essayez de modifier les filtres.</p>
                  </div>
                </td>
              </tr>
            ) : (
              sales.map((sale) => (
                <tr key={sale.id} className="hover:bg-blue-50/40 transition duration-150 group">
                  <td className="py-4 px-6 whitespace-nowrap text-sm text-gray-600">
                    <div className="flex flex-col">
                        <span className="font-medium text-gray-800">
                            {new Date(sale.created_at).toLocaleDateString('fr-FR')} 
                        </span>
                        <span className="text-xs text-gray-400">
                            {new Date(sale.created_at).toLocaleTimeString('fr-FR', {hour: '2-digit', minute:'2-digit'})}
                        </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-xs font-mono text-gray-500 bg-gray-50/50 rounded-lg">
                    #{sale.id.substring(0, 8)}...
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-sm font-medium text-gray-900">
                    {sale.client ? (
                        <div className="flex flex-col">
                            <span>{sale.client.nom}</span>
                            {sale.client.ifu && <span className="text-[10px] text-gray-400">IFU: {sale.client.ifu}</span>}
                        </div>
                    ) : (
                        <span className="text-gray-400 italic text-xs">Client divers</span>
                    )}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        {sale.user?.nom} {sale.user?.prenom}
                    </div>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-center">
                    {Number(sale.aib_taux) > 0 ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-100">
                            {Number(sale.aib_taux) * 100}%
                        </span>
                    ) : (
                        <span className="text-gray-700">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-right">
                    <span className="text-sm font-bold text-gray-900">{Number(sale.montant_total).toLocaleString()} F</span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onViewInvoice(sale)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Voir Détails"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {sale.chemin_facture && (
                        <a 
                          href={`http://localhost:8000/storage/${sale.chemin_facture}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                          title="Télécharger PDF"
                        >
                          <FileText className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* Footer Pagination (Visuel) */}
      {sales.length > 0 && (
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500">
            <span>Affichage de {sales.length} résultats</span>
            <div className="flex gap-2">
                <button className="p-1.5 border rounded-md bg-white disabled:opacity-50" disabled><ChevronLeft className="w-4 h-4"/></button>
                <button className="p-1.5 border rounded-md bg-white disabled:opacity-50" disabled><ChevronRight className="w-4 h-4"/></button>
            </div>
          </div>
      )}
    </div>
  );
};
export default HistoriqueTable;
