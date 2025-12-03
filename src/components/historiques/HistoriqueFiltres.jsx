import { Filter, Calendar, User, FileText, Search } from "lucide-react";
import { useState } from "react";

const HistoriqueFiltres = ({ filters, onFiltersChange, users }) => {
  const [showCustomDates, setShowCustomDates] = useState(false);

  const handlePeriodChange = (period) => {
    onFiltersChange({ ...filters, period });
    setShowCustomDates(period === 'custom');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-6">
      <div className="flex items-center mb-4 pb-2 border-b border-gray-100">
        <Filter className="w-5 h-5 text-blue-600 mr-2" />
        <h2 className="text-lg font-bold text-gray-800">Filtres de recherche</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Filtre Période */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="w-4 h-4 inline mr-1 text-gray-400" />
            Période
          </label>
          <select
            value={filters.period}
            onChange={(e) => handlePeriodChange(e.target.value)}
            className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            <option value="today">Aujourd'hui</option>
            <option value="yesterday">Hier</option>
            <option value="last7days">7 derniers jours</option>
            <option value="custom">Période personnalisée</option>
          </select>
        </div>

        {/* Filtre Vendeur */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <User className="w-4 h-4 inline mr-1 text-gray-400" />
            Vendeur
          </label>
          <select
            value={filters.vendeurId}
            onChange={(e) => onFiltersChange({ ...filters, vendeurId: e.target.value })}
            className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            <option value="all">Tous les vendeurs</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>{user.nom} {user.prenom}</option>
            ))}
          </select>
        </div>

        {/* Filtre Article */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FileText className="w-4 h-4 inline mr-1 text-gray-400" />
            Article
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Ex: Savon..."
              value={filters.articleName}
              onChange={(e) => onFiltersChange({ ...filters, articleName: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          </div>
        </div>
      </div>

      {/* Dates personnalisées */}
      {showCustomDates && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100 animate-in slide-in-from-top-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-gray-500 mb-1">
              Du
            </label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => onFiltersChange({ ...filters, startDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-gray-500 mb-1">
              Au
            </label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => onFiltersChange({ ...filters, endDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
};
export default HistoriqueFiltres;