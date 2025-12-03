import React, { useState, useEffect, useMemo } from 'react';
import { 
  TrendingUp, ShoppingBag, Box, Calendar, 
  Clock, Loader2, AlertTriangle, Download
} from 'lucide-react';
import venteService from '../services/venteService';

// Fonction utilitaire pour formater une date en YYYY-MM-DD
const formatDate = (date) => date.toISOString().slice(0, 10);

// Initialisation des dates par défaut (aujourd'hui)
const today = formatDate(new Date());

// ============================================================================
// COMPOSANT PRINCIPAL
// ============================================================================
const DailyReportPage = () => {
  // Initialisation à la journée en cours
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);

  const [reportData, setReportData] = useState([]);
  const [totalCA, setTotalCA] = useState(0);
  const [ca, setCa] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fonction de chargement des données
  const loadReport = async () => {
    // Vérification de base pour éviter l'appel si les dates ne sont pas valides
    if (!startDate || !endDate || new Date(startDate) > new Date(endDate)) {
        setError("Veuillez sélectionner un intervalle de temps valide.");
        setReportData([]);
        setTotalCA(0);
        return;
    }
    
    setIsLoading(true);
    setError(null);
    try {
      const response = await venteService.getDailyReport(startDate, endDate);
      console.log("Données du rapport reçues :", response);
      setReportData(response.data.report_data);
      setTotalCA(response.data.total_ca);
      setCa(Number(response.data.aib_montant) + Number(totalCA));
    } catch (err) {
      console.error("Erreur lors du chargement du rapport :", err);
      setError("Impossible de charger les données du rapport. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  // Déclenchement du chargement lorsque l'intervalle change
  useEffect(() => {
    loadReport();
  }, [startDate, endDate]);

  const formattedPeriod = useMemo(() => {
    const start = new Date(startDate).toLocaleDateString('fr-FR');
    const end = new Date(endDate).toLocaleDateString('fr-FR');
    
    if (startDate === endDate) {
      return `pour le ${start}`;
    }
    return `du ${start} au ${end}`;
  }, [startDate, endDate]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête et sélecteur de période */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Clock className="w-6 h-6 text-blue-600" />
              Rapport de Ventes Agrégées
            </h1>
            <p className="text-gray-500 text-sm mt-1">
                Point des ventes agrégées par article <span className="font-semibold text-blue-600">{formattedPeriod}</span>.
            </p>
          </div>
          
          {/* Sélecteurs de dates */}
          <div className="mt-4 sm:mt-0 flex flex-col md:flex-row gap-3 bg-white p-3 rounded-xl border border-gray-300 shadow-md">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <label className="text-sm text-gray-700 font-medium">Début:</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="font-medium text-gray-700 focus:outline-none bg-transparent p-1 border rounded"
              />
            </div>
            <div className="flex items-center gap-2 border-t md:border-t-0 md:border-l md:pl-3 pt-3 md:pt-0 border-gray-200">
              <Calendar className="w-4 h-4 text-gray-400" />
              <label className="text-sm text-gray-700 font-medium">Fin:</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="font-medium text-gray-700 focus:outline-none bg-transparent p-1 border rounded"
              />
            </div>
          </div>
        </div>

        {/* 1. Résumé (Chiffre d'Affaires) */}
        <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-2xl shadow-xl p-6 mb-6 text-white flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-green-100 text-sm font-medium uppercase tracking-wide">Chiffre d'Affaires Total pour la Période</p>
              <h2 className="text-4xl font-black tracking-tight">{ca} <span className="text-xl font-normal opacity-80">FCFA</span></h2>
            </div>
          </div>
          
          {/* <div className="border-t md:border-t-0 md:border-l border-green-400 pt-4 md:pt-0 md:pl-8 flex justify-end">
            <button className="flex items-center gap-2 px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-green-50 transition font-medium shadow-md">
                <Download className="w-5 h-5" /> Exporter le Rapport
            </button>
          </div> */}
        </div>
        
        {/* 2. Erreur / Chargement */}
        {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-4 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5" />
                <p>{error}</p>
            </div>
        )}

        {/* 3. Tableau de détail par article */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-4 bg-white border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-gray-600" />
                Détail des ventes par produit
            </h3>
          </div>
          
          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center text-blue-600">
              <Loader2 className="w-8 h-8 animate-spin mb-3" />
              <p className="font-medium">Chargement du rapport de la période...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Article</th>
                    <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Quantité Totale Vendue</th>
                    <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Montant Article</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {reportData.map((item, index) => {
                    const percentage = totalCA > 0 ? ((item.total_montant / totalCA) * 100).toFixed(1) : 0;
                    return (
                      <tr key={item.article_id} className="hover:bg-gray-50 transition">
                        <td className="py-4 px-6 text-sm font-medium text-gray-800 flex items-center gap-3">
                          <Box className="w-4 h-4 text-gray-400" />
                          {item.article_nom}
                        </td>
                        <td className="py-4 px-6 text-sm font-semibold text-center text-blue-600">
                          {item.total_quantite.toLocaleString()}
                        </td>
                        <td className="py-4 px-6 text-sm font-bold text-gray-900 text-right">
                          {item.total_montant.toLocaleString()} F
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot className="bg-blue-50/50 border-t-2 border-blue-200">
                    <tr>
                        <td colSpan="2" className="py-4 px-6 text-lg font-bold text-gray-700">Total Global</td>
                        <td className="py-4 px-6 text-lg font-black text-blue-700 text-right">
                            {totalCA.toLocaleString()} F
                        </td>
                       
                    </tr>
                </tfoot>
              </table>
            </div>
          )}
          
          {reportData.length === 0 && !isLoading && !error && (
            <div className="py-16 text-center text-gray-400">
                <AlertTriangle className="w-12 h-12 mb-3 mx-auto opacity-20" />
                <p>Aucune vente enregistrée dans la période sélectionnée.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default DailyReportPage;