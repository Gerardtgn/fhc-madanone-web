import { X, User, Download, ShoppingBag } from "lucide-react";
import { BACK_URL } from "../../services/config";

const FactureModal = ({ invoice, onClose }) => {
  if (!invoice) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] scale-100 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
              Détail Vente
              <span className="text-xs font-mono font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded ml-2">
                #{invoice.id.substring(0, 8)}
              </span>
            </h3>
            <p className="text-gray-500 text-xs mt-1">
              {new Date(invoice.created_at).toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' })}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 bg-gray-50/50">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <p className="text-xs uppercase font-bold text-gray-400 mb-2">Information Client</p>
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                        <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                        <p className="font-semibold text-gray-800">{invoice.client?.nom || "Client de passage"}</p>
                        {invoice.client?.ifu && <p className="text-xs text-gray-500">IFU: {invoice.client.ifu}</p>}
                    </div>
                </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <p className="text-xs uppercase font-bold text-gray-400 mb-2">Vendeur</p>
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-50 rounded-lg">
                        <User className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                        <p className="font-semibold text-gray-800">{invoice.user?.nom}</p>
                        {/* <p className="text-xs text-gray-500">ID: {invoice.user?.id}</p> */}
                    </div>
                </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b border-gray-100">
                  <tr>
                    <th className="py-3 px-4 text-left">Article</th>
                    <th className="py-3 px-4 text-center">Qté</th>
                    <th className="py-3 px-4 text-right">P.U Réel</th>
                    <th className="py-3 px-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {invoice.ligne_ventes.map((ligne) => (
                    <tr key={ligne.id}>
                      <td className="py-3 px-4 font-medium text-gray-700">{ligne.article.nom}</td>
                      <td className="py-3 px-4 text-center text-gray-600">{ligne.quantite}</td>
                      <td className="py-3 px-4 text-right text-gray-600">{Number(ligne.prix_reel).toLocaleString()}</td>
                      <td className="py-3 px-4 text-right font-bold text-gray-800">
                        {(ligne.quantite * ligne.prix_reel).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>

          <div className="flex justify-end">
            <div className="w-full sm:w-2/3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-500">
                        <span>Sous-total (HT)</span>
                        <span>{(invoice.montant_total - invoice.aib_montant).toLocaleString()} F</span>
                    </div>
                    <div className="flex justify-between text-blue-600 font-medium">
                        <span>AIB ({invoice.aib_taux * 100}%)</span>
                        <span>+ {Number(invoice.aib_montant).toLocaleString()} F</span>
                    </div>
                    <div className="border-t border-gray-100 pt-3 mt-3 flex justify-between items-end">
                        <span className="font-bold text-gray-800">Total Payé</span>
                        <span className="text-2xl font-black text-blue-700 leading-none">
                            {Number(invoice.montant_total).toLocaleString()} <span className="text-sm text-gray-400 font-normal">FCFA</span>
                        </span>
                    </div>
                </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-between items-center">
            {invoice.chemin_facture ? (
                <a 
                    href={`${BACK_URL}/storage/${invoice.chemin_facture}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition text-sm"
                >
                    <Download className="w-4 h-4" /> Télécharger le PDF
                </a>
            ) : <span></span>}
            
           <button 
             onClick={onClose}
             className="px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition font-medium shadow-lg shadow-gray-200"
           >
             Fermer
           </button>
        </div>
      </div>
    </div>
  );
};
export default FactureModal;