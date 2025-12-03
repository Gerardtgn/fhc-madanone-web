import React, { useState, useEffect, useRef } from 'react';
import { MoreVertical, Edit, Trash, AlertTriangle } from 'lucide-react';

const ArticleTable = ({ articles, onEdit, onDelete }) => {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenuId(null);
      }
    };

    if (openMenuId !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenuId]);

  const isExpiringSoon = (date) => {
    if (!date) return false;
    const today = new Date();
    const expiryDate = new Date(date);
    const diffDays = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0;
  };

  const isExpired = (date) => {
    if (!date) return false;
    return new Date(date) < new Date();
  };

  const totalPages = Math.ceil(articles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedArticles = articles.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Nom</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Famille</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Code barre</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Prix d'achat</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Stock</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Prix Unitaire</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Prix moyen</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Prix en gros</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {paginatedArticles.map((article) => {
              // const expired = isExpired(article.date_peremption);
              // const expiringSoon = isExpiringSoon(article.date_peremption);

              return (
                <tr
                  key={article.id}
                  className='hover:bg-gray-50 transition-colors'
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {article.nom}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {article.famille.nom || '—'}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-mono">
                    {article.code_barre}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {article.prix_achat ? Number(article.prix_achat).toFixed(2) : '—'} F CFA
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 py-1 rounded-full ${
                        article.stock_actuel < 10
                          ? 'bg-red-100 text-red-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {article.stock_actuel}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {Number(article.prix_unitaire).toFixed(2)} F CFA
                  </td>

                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {Number(article.prix_moyen).toFixed(2)} F CFA
                  </td>

                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {Number(article.prix_gros).toFixed(2)} F CFA
                  </td>

                  {/* ACTIONS */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm relative">
                    <button
                      onClick={() =>
                        setOpenMenuId(openMenuId === article.id ? null : article.id)
                      }
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                      <MoreVertical size={20} className="text-gray-600" />
                    </button>

                    {openMenuId === article.id && (
                      <div
                        ref={menuRef}
                        className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-10"
                      >
                        <button
                          onClick={() => {
                            onEdit(article);
                            setOpenMenuId(null);
                          }}
                          className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                        >
                          <Edit size={16} className="text-blue-600" />
                          Modifier
                        </button>

                        {/* <button
                          onClick={() => {
                            onDelete(article);
                            setOpenMenuId(null);
                          }}
                          className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 rounded-b-lg"
                        >
                          <Trash size={16} />
                          Supprimer
                        </button> */}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {articles.length === 0 && (
        <div className="text-center py-12 text-gray-500">Aucun article trouvé</div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Page {currentPage} sur {totalPages} ({articles.length} articles)
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              Précédent
            </button>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              Suivant
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticleTable;
