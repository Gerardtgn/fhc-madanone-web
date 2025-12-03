import React, { useState, useMemo, useEffect } from 'react';
import { 
   FileText, 
} from 'lucide-react';
import HistoriqueFiltres from '../components/historiques/HistoriqueFiltres';
import HistoriqueSummary from '../components/historiques/HistoriqueSummary';
import venteService from '../services/venteService';
import userService from '../services/userService';
import HistoriqueTable from '../components/historiques/HistoriqueTable.JSX';
import FactureModal from '../components/historiques/FactureModal';


const HistoriqueVentesPage = () => {
  const [filters, setFilters] = useState({
    period: 'today',
    vendeurId: 'all',
    articleName: '',
    startDate: '',
    endDate: ''
  });
  
  const [salesData, setSalesData] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Chargement initial des données
  useEffect(() => {
    loadSalesData();
    loadUsers();
  }, [filters.period, filters.startDate, filters.endDate]); // Recharger si la période change

  const loadSalesData = async () => {
    
    
    const data = await venteService.getAll();
    const allSales = data.data || []; // Sécurité

    // Simulation du filtrage DATE côté client (puisqu'on mock l'API)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let filteredByDate = [...allSales];

    if (filters.period === 'today') {
      filteredByDate = allSales.filter(sale => {
        const saleDate = new Date(sale.created_at);
        saleDate.setHours(0, 0, 0, 0);
        return saleDate.getTime() === today.getTime();
      });
    } else if (filters.period === 'yesterday') {
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      filteredByDate = allSales.filter(sale => {
        const saleDate = new Date(sale.created_at);
        saleDate.setHours(0, 0, 0, 0);
        return saleDate.getTime() === yesterday.getTime();
      });
    } else if (filters.period === 'last7days') {
      const last7Days = new Date(today);
      last7Days.setDate(last7Days.getDate() - 7);
      filteredByDate = allSales.filter(sale => {
        const saleDate = new Date(sale.created_at);
        return saleDate >= last7Days;
      });
    } else if (filters.period === 'custom' && filters.startDate && filters.endDate) {
      const start = new Date(filters.startDate);
      const end = new Date(filters.endDate);
      end.setHours(23, 59, 59, 999);
      filteredByDate = allSales.filter(sale => {
        const saleDate = new Date(sale.created_at);
        return saleDate >= start && saleDate <= end;
      });
    }

    setSalesData(filteredByDate);
  };

  const loadUsers = async () => {
    const data = await userService.getAll();
    setUsers(data.data || []);
  };

  // Filtrage côté client (vendeur et article)
  const filteredSales = useMemo(() => {
    let filtered = [...salesData];

    // Filtre par vendeur
    if (filters.vendeurId !== 'all') {
      filtered = filtered.filter(sale => sale.vendeur_id === filters.vendeurId);
    }

    // Filtre par nom d'article
    if (filters.articleName.trim()) {
      filtered = filtered.filter(sale =>
        sale.ligne_ventes.some(item =>
          item.article.nom.toLowerCase().includes(filters.articleName.toLowerCase())
        )
      );
    }

    return filtered;
  }, [salesData, filters.vendeurId, filters.articleName]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6 flex items-center gap-3">
          <div className="p-3 bg-blue-600 rounded-xl shadow-lg shadow-blue-200">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Historique des Ventes</h1>
            <p className="text-gray-500 text-sm">Gestion et analyse des transactions</p>
          </div>
        </div>

        {/* Filtres */}
        <HistoriqueFiltres
          filters={filters}
          onFiltersChange={setFilters}
          users={users}
        />

        {/* Résumé (Chiffre d'affaire) */}
        <HistoriqueSummary sales={filteredSales} />

        {/* Tableau */}
        <HistoriqueTable
          sales={filteredSales}
          onViewInvoice={setSelectedInvoice}
        />

        {/* Modal */}
        {selectedInvoice && (
          <FactureModal
            invoice={selectedInvoice}
            onClose={() => setSelectedInvoice(null)}
          />
        )}
      </div>
    </div>
  );
};

export default HistoriqueVentesPage;