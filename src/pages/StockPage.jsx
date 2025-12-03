import React, { useState, useEffect } from 'react';
import { Plus, Search, Store, Package } from 'lucide-react';
import ArticleFormModal from '../components/stock/ArticleFormModal';
import DeleteConfirmModal from '../components/stock/DeleteConfirmModal';
import ArticleTable from '../components/stock/ArticleTable';
import SuccessMessage from "../components/common/SuccessMessage";
import ErrorMessage from "../components/common/ErrorMessage";
import magasinService from '../services/magasinService';
import familleService from '../services/familleService';
import articleService from '../services/articleService';

const StockPage = () => {
  const [magasins, setMagasins] = useState([]);
  const [familles, setFamilles] = useState([]);
  const [articles, setArticles] = useState([]);

  const [selectedMagasin, setSelectedMagasin] = useState(null);
  const [selectedFamille, setSelectedFamille] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentArticle, setCurrentArticle] = useState(null);
  const [articleToDelete, setArticleToDelete] = useState(null);

  const [alert, setAlert] = useState(null);
  const [errorTitle, setErrorTitle] = useState(null);
  const [alertSuccess, setAlertSuccess] = useState(null);
  const [successTitle, setSuccessTitle] = useState(null);

  /** Charger magasins au chargement */
  useEffect(() => {
    magasinService.getAll().then(res => setMagasins(res.data));
  }, []);

  /** Charger familles selon magasin sélectionné */
  useEffect(() => {
    if (selectedMagasin) {
      familleService.getByMagasin(selectedMagasin.id).then(res => setFamilles(res.data));
    } else {
      setFamilles([]);
    }
  }, [selectedMagasin]);

  /** Charger articles selon filtres */
  useEffect(() => {
    const filters = {};

    if (selectedMagasin) filters.magasin_id = selectedMagasin.id;
    if (selectedFamille) filters.famille_id = selectedFamille.id;

    articleService.getAll(filters).then(res => setArticles(res.data));
  }, [selectedMagasin, selectedFamille, searchTerm]);

  /** Ajouter / Modifier un article */
  const handleSaveArticle = async (data) => {
    if (currentArticle) {
      await articleService.update(currentArticle.id, data);
    } else {
      await articleService.create(data);
    }

    setIsModalOpen(false);
    setCurrentArticle(null);

    const refresh = await articleService.getAll();
    setArticles(refresh.data);
  };

  const handleDeleteArticle = async () => {
    await articleService.delete(articleToDelete.id);

    setIsDeleteModalOpen(false);
    setArticleToDelete(null);

    const refresh = await articleService.getAll();
    setArticles(refresh.data);
  };

  const filteredArticles = articles.filter((article) => {
  const term = searchTerm.toLowerCase();

  return (
    article.nom.toLowerCase().includes(term) ||
    article.code_barre?.toLowerCase().includes(term) ||
    article.famille?.nom.toLowerCase().includes(term)
  );
});

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* ---- HEADER ---- */}
        <h1 className="text-4xl font-bold mb-4">Gestion des Articles</h1>

        <div className="bg-white rounded-xl shadow p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">

            {/* ---- Sélection Magasin ---- */}
            <div>
              <label className="text-sm font-medium flex items-center gap-2">
                <Store size={18} className="text-blue-600" />
                Rayon
              </label>

              <select
                value={selectedMagasin?.id || ''}
                onChange={(e) => {
                  const mg = magasins.find(m => m.id === e.target.value);
                  setSelectedMagasin(mg || null);
                  setSelectedFamille(null);
                }}
                className="w-full border px-3 py-2 rounded-lg"
              >
                <option value="">Tous les rayons</option>
                {magasins.map(m => (
                  <option key={m.id} value={m.id}>{m.nom}</option>
                ))}
              </select>
            </div>

            {/* ---- Sélection Famille ---- */}
            <div>
              <label className="text-sm font-medium flex items-center gap-2">
                <Package size={18} className="text-green-600" />
                Famille
              </label>

              <select
                value={selectedFamille?.id || ''}
                onChange={(e) => {
                  const fm = familles.find(f => f.id === e.target.value);
                  setSelectedFamille(fm || null);
                }}
                disabled={!selectedMagasin}
                className="w-full border px-3 py-2 rounded-lg disabled:bg-gray-100"
              >
                <option value="">Toutes les familles</option>
                {familles.map(f => (
                  <option key={f.id} value={f.id}>{f.nom}</option>
                ))}
              </select>
            </div>

            {/* ---- Recherche ---- */}
            <div>
              <label className="text-sm font-medium">Recherche</label>
              <div className="relative">
                <Search className="absolute left-2 top-3 text-gray-400" size={18}/>
                <input
                  type="text"
                  placeholder="Rechercher un article..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border pl-8 px-3 py-2 rounded-lg"
                />
              </div>
            </div>

            {/* ---- Actions ---- */}
            <div className="flex flex-col md:flex-row gap-2">
              

              <button
                onClick={() => {
                  if (!selectedMagasin || !selectedFamille) {
                    setErrorTitle('Attention');
                    setAlert("Veuillez choisir le rayon et la famille!");
                  }
                  else{
                  setCurrentArticle(null);
                  setIsModalOpen(true);
                  }
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <Plus size={18}/>
                Ajouter
              </button>
            </div>

          </div>
        </div>

        {/* ---- TABLE DES ARTICLES ---- */}
        <ArticleTable
          articles={filteredArticles}
          onEdit={(article) => {
            setCurrentArticle(article);
            setIsModalOpen(true);
          }}
          onDelete={(article) => {
            setArticleToDelete(article);
            setIsDeleteModalOpen(true);
          }}
        />

        {/* ---- Modales ---- */}
        <ArticleFormModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setCurrentArticle(null);
          }}
          onSave={handleSaveArticle}
          article={currentArticle}
          magasinId={selectedMagasin?.id}
          familleId={selectedFamille?.id}
        />

        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteArticle}
          itemName={articleToDelete?.nom}
        />
        <ErrorMessage title={errorTitle} message={alert} onClose={() => setAlert(null)} />
        <SuccessMessage title={successTitle} message={alertSuccess} onClose={() => setAlertSuccess(null)} />
      </div>
    </div>
  );
};

export default StockPage;
