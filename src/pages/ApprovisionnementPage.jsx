import  { useState, useEffect, useCallback } from "react";

import articleService from "../services/articleService";
import approvisionnementService from "../services/approvisionnementService";
import SuccessMessage from "../components/common/SuccessMessage";
import ErrorMessage from "../components/common/ErrorMessage";
import ConfirmModal from "../components/approvisionnement/ConfirmModal";
import ProductListSearch from "../components/approvisionnement/ProductListSearch";
import RestockList from "../components/approvisionnement/RestockList";

const ApprovisionnementPage = () => {
  const [products, setProducts] = useState([]);
  const [restockItems, setRestockItems] = useState([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [errorTitle, setErrorTitle] = useState(null);
  const [alertSuccess, setAlertSuccess] = useState(null);
  const [successTitle, setSuccessTitle] = useState(null);


  useEffect(() => { load(); }, []);

  const load = async () => {
    setIsLoading(true);
    const res = await articleService.getAll();
    setProducts(res.data);
    setIsLoading(false);
  };

  const addProduct = useCallback((p) => {

  setRestockItems((prev) => {
    if (prev.some((i) => i.id === p.id)) return prev; // Double sécurité
    return [
      ...prev,
      {
        ...p,
        stock_initial: p.stock_actuel,
        quantite_ajout: 0,
      },
    ];
  });
}, []);

  const updateItem = (id, field, value) => {
    setRestockItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, [field]: value } : i))
    );
  };

  const removeItem = (id) => {
    setRestockItems((prev) => prev.filter((i) => i.id !== id));
  };

  const submit = async () => {
    setConfirmOpen(false);
    setIsSubmitting(true);

    try {
      await approvisionnementService.restock(restockItems);
      setSuccessTitle('Succès');
      setAlertSuccess("Stock mis à jour avec succès !");
      setRestockItems([]);
      load();
    }
    catch{
      setErrorTitle('Erreur');
      setAlert('Erreur lors de l\'approvisionnement');
    }
     finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-100 mt-4 overflow-hidden">
      <SuccessMessage title={successTitle} message={alertSuccess} onClose={() => setAlertSuccess(null)} />
      <ErrorMessage title={errorTitle} message={alert} onClose={()=> setAlert(null)} />

      <ConfirmModal
        open={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={submit}
      />

      {/* GAUCHE */}
      <div className="lg:w-[35%] h-[40vh] lg:h-full flex flex-col">
        <ProductListSearch
          allProducts={products}
          restockItems={restockItems}
          onSelectProduct={addProduct}
          onBarcodeMatch={addProduct}
          isLoading={isLoading}
        />
      </div>

      {/* DROITE */}
      <div className="lg:w-[65%] h-[60vh] lg:h-full">
        <RestockList
          restockItems={restockItems}
          onUpdateItem={updateItem}
          onRemoveItem={removeItem}
          onValidate={() => setConfirmOpen(true)}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
};

export default ApprovisionnementPage;
