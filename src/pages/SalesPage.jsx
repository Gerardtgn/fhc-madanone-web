import React, { useState, useMemo, useEffect } from 'react';
import { 
  ShoppingCart, 
  CreditCard, 
   Loader2, 
} from 'lucide-react';
import ProductListSection from '../components/sales/ProductListSection';
import CustomerSelector from '../components/sales/CustomerSelector';
import CartRow from '../components/sales/cartRow';
import ErrorMessage from '../components/common/ErrorMessage';
import articleService from '../services/articleService';
import venteService from '../services/venteService';
import Button from '../components/sales/Button';
import { BACK_URL } from '../services/config';

// ============================================================================
// LOGIQUE DE PRIX ET CALCUL AIB
// ============================================================================

const getSystemPrice = (product, quantity) => {
  if (quantity >= product.quantite_gros) return product.prix_gros;
  if (quantity >= product.quantite_moyenne) return product.prix_moyen;
  return product.prix_unitaire;
};

// Fonction utilitaire pour le formatage monétaire
const formatPrice = (price) => {
  if (typeof price !== 'number' || isNaN(price)) return '0';
  return price.toLocaleString('fr-FR', { minimumFractionDigits: 0 });
};


const SalesPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [newClientData, setNewClientData] = useState(null);
  const [products, setProducts] = useState([]); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alertMessage, setAlertMessage] = useState(null);
  const [title, setTitle] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [applyAib, setApplyAib] = useState(false);


  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await articleService.getAll();   
      setProducts(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement des produits:", error);
    }
    finally {
      setIsLoading(false);
    }}
    ;
  useEffect(() => {
    fetchProducts();
  }, []);

  const toggleAib = ()=>{
    setApplyAib(!applyAib);
  };
  

  // Fonction utilitaire pour trouver le stock disponible (actuel - déjà dans le panier)
  const getAvailableStock = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return 0;

    const itemInCart = cartItems.find(item => item.product.id === productId);
    const qtyInCartExcludingItem = itemInCart ? itemInCart.quantity : 0;

    // Pour l'ajout, on vérifie le stock total disponible
    return product.stock_actuel - qtyInCartExcludingItem;
  };


  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.product.id === product.id);
      if (exists) {
        return prev.map(item => 
          item.product.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prev, { product, quantity: 1, negotiatedPrice: null }];
    });
  };

  const updateQuantity = (id, newQty) => {
    const itemToUpdate = cartItems.find(item => item.product.id === id);
    if (!itemToUpdate) return;

    let quantity = isNaN(newQty) || newQty < 1 ? 1 : newQty;

    // 1. Vérification de la disponibilité
    const availableStock = itemToUpdate.product.stock_actuel;

    if (quantity > availableStock) {
        setTitle("Stock Insuffisant");
        setAlertMessage(
            `Quantité demandée (${quantity}) pour "${itemToUpdate.product.nom}" dépasse le stock disponible (${availableStock}).`
        );
        // On ne met pas à jour la quantité si elle dépasse le stock
        return;
    }

    // 2. Mise à jour si la quantité est valide
    setCartItems(prev => prev.map(item =>
      item.product.id === id ? { ...item, quantity: quantity } : item
    ));
  };

  const updatePrice = (id, newPrice) => {
    setCartItems(prev => prev.map(item => 
      item.product.id === id ? { ...item, negotiatedPrice: newPrice } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.product.id !== id));
  };


// CALCULS COMPLETS DU PANIER (HT, AIB, TTC)
const { subtotalHT, totalQuantity, aibRate, aibAmount, totalTTC } = useMemo(() => {
    let subtotal = 0;
    let totalQty = 0;
    
    // 1. Calcul du Sous-Total HT et de la Quantité Totale
    cartItems.forEach(item => {
      const sysPrice = getSystemPrice(item.product, item.quantity);
      const price = item.negotiatedPrice ? parseFloat(item.negotiatedPrice) : sysPrice;
      subtotal += price * item.quantity;
      totalQty += item.quantity;
    });

    // 2. Détermination du Taux AIB
    let rate = 0;
    
    // Déterminer si un IFU valide est présent (Répertorié ou Nouveau)
    const hasIfuRepertoire = selectedClient && selectedClient.ifu;
    const hasIfuNewClient = newClientData && newClientData.ifu && newClientData.nom && newClientData.telephone;
    
    // Client avec IFU (répertorié OU nouveau/valide)
    const clientQualifieIFU = hasIfuRepertoire || hasIfuNewClient;
    
    if(applyAib){
      if (totalQty >= 100) {
        if (clientQualifieIFU) {
            // Quantité >= 100 ET Client Répertorié avec IFU OU Nouveau Client avec IFU
            rate = 0.01; // 1%
        } else {
            // Quantité >= 100 MAIS Client Sans IFU / non répertorié sans IFU
            rate = 0.05; // 5%
        }
    } else if (clientQualifieIFU) {
        // Quantité < 100 MAIS Client avec IFU (AIB non applicable car qté trop faible)
        rate = 0;
    } 
    }
    // Si Qte < 100 ET pas d'IFU, le taux reste 0.

    // 3. Calcul de l'AIB
    const aib = subtotal * rate;

    // 4. TVA est 0%
    const tva = 0;
    
    // 5. Total TTC
    const total = subtotal + tva + aib;

    return { 
        subtotalHT: subtotal, 
        totalQuantity: totalQty, 
        aibRate: rate, 
        aibAmount: aib, 
        totalTTC: total 
    };
}, [cartItems, selectedClient, newClientData, applyAib]); //


  // GESTION DE LA VENTE (API CALL)

  const handleCheckout = async () => {
  if (cartItems.length === 0) {
    setTitle("Panier Vide");
    setAlertMessage("Veuillez ajouter des articles au panier avant de facturer.");
    return;
  }

  // LOGIQUE DE VALIDATION DU NOUVEAU CLIENT
  let newUser = null;
  
  if (newClientData) {
    console.log('newClientData', newClientData);
    const { nom, telephone, ifu } = newClientData;
    
    // Si un champ est rempli, les autres obligatoires doivent l'être
    if ((nom || telephone || ifu)) {
        if (!nom || !telephone) {
             setTitle("Erreur Nouveau Client");
             setAlertMessage("Le **Nom complet** et le **Téléphone** sont obligatoires si vous enregistrez un nouveau client.");
             return; // Arrêter le checkout
        }
        
        // Construction de l'objet newUser à envoyer à l'API
        newUser = {
            nom: nom,
            contact: telephone,
            ifu: ifu || null,
        };
        console.log('newUser', newUser);
    }
  }

  setIsSubmitting(true);

  const saleData = {
    montant_total: totalTTC,
    aib_montant: aibAmount,
    aib_taux: aibRate,
    sous_total_ht: subtotalHT,
    total_quantite: totalQuantity,

    // Utilisation de newUser si présent, sinon utiliser selectedClient
    client_id: selectedClient ? selectedClient.id : null,
    client_ifu: selectedClient ? selectedClient.ifu : (newUser ? newUser.ifu : null), 
    
    // NOUVEAU : Ajout de l'objet newUser si rempli
    newUser: newUser,

    lignes_vente: cartItems.map(item => {
      const systemPrice = getSystemPrice(item.product, item.quantity);
      const prixReel = item.negotiatedPrice ? parseFloat(item.negotiatedPrice) : systemPrice;

      return {
        article_id: item.product.id,
        nom_produit: item.product.nom,
        quantite: item.quantity,
        prix_reel: prixReel,
      };
    }),
  };

  try {
    const response = await venteService.create(saleData);
    const pdfPath = response.data.pdf_path;
    const url = `${BACK_URL}/storage/${pdfPath}`;
    setPdfUrl(url);
    setShowModal(true);

    // Après une vente réussie, on réinitialise le panier
    setCartItems([]);
    setSelectedClient(null);
    setNewClientData(null);
    fetchProducts(); // Recharger les produits pour mettre à jour les stocks
    
  } catch (error) {
    console.error("Erreur de vente:", error);
    setTitle("Erreur de vente");
    setAlertMessage(
        'Une erreur est survenue lors de l\'enregistrement de la vente. Veuillez réessayer.'
    );
  } finally {
    setIsSubmitting(false);
  }
};

const handleDownload = () => {
    if (!pdfUrl) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "facture.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    handleClose(); // Fermer après action
  };

  const handlePrint = () => {
    if (!pdfUrl) return;
    // Ouvrir dans un nouvel onglet pour que le navigateur gère l'impression
    window.open(pdfUrl, "_blank"); 
    handleClose();
  };

  const handleClose = () => {
    setShowModal(false);
    setPdfUrl(null); // Nettoyage
  };


  return (
    <div className="h-screen w-full bg-gray-100 p-3 lg:p-4 flex flex-col lg:flex-row gap-4 overflow-hidden font-sans text-gray-900">
      {showModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50 backdrop-blur-sm transition-opacity">
    {/* Conteneur du Modal */}
    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 transform transition-all scale-100">
      
      {/* Icône de succès */}
      <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
        <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
        </svg>
      </div>

      {/* Texte */}
      <div className="text-center">
        <h3 className="text-xl font-bold text-gray-900">Vente enregistrée !</h3>
        <p className="mt-2 text-sm text-gray-500">
          La facture a été générée avec succès.<br/>
          Souhaitez-vous la télécharger ou l'imprimer directement ?
        </p>
      </div>

      {/* Boutons d'action */}
      <div className="mt-8 flex flex-col gap-3">
        {/* Groupe boutons principaux */}
        <div className="flex gap-3">
          <button
            onClick={handleDownload}
            className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Télécharger
          </button>

          <button
            onClick={handlePrint}
            className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
            Imprimer
          </button>
        </div>

        {/* Bouton Annuler */}
        <button
          onClick={handleClose}
          className="w-full inline-flex justify-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
        >
          Fermer / Annuler
        </button>
      </div>
    </div>
  </div>
)}
      <ErrorMessage title={title} message={alertMessage} onClose={() => setAlertMessage(null)} />
      {/* Colonne Gauche (Produits) */}
     
      <div className="lg:w-[60%] h-[50vh] lg:h-full flex flex-col min-w-0">
        <ProductListSection 
          onAddToCart={handleAddToCart} 
          cartItems={cartItems}
          products={products}
          isLoading={isLoading}
        />
      </div>

      {/* Colonne Droite (Config & Panier) */}
      <div className="lg:w-[40%] h-[50vh] lg:h-full flex flex-col min-w-0">
        {/* Bloc Client */}
        <CustomerSelector onSelectClient={setSelectedClient} selectedClient={selectedClient} onNewClientDataChange={setNewClientData}/>
        
        {/* Bloc Panier */}
        <div className="flex flex-col flex-1 bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
          {/* Header Panier */}
          <div className="p-4 bg-white border-b border-gray-200 shadow-sm z-10">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-blue-600" />
                Panier Actuel
              </h2>
              <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">
                {totalQuantity} unités
              </span>
            </div>
          </div>

          {/* Zone Liste Articles */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 opacity-50">
                <ShoppingCart className="w-16 h-16" />
                <p>Le panier est vide</p>
              </div>
            ) : (
              cartItems.map(item => (
                <CartRow 
                  key={item.product.id} 
                  item={item} 
                  updateQuantity={updateQuantity}
                  updatePrice={updatePrice}
                  removeItem={removeItem}
                />
              ))
            )}
          </div>

          {/* Footer Totaux & Actions */}
          <div className="p-4 bg-white border-t border-gray-200 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
            
            {/* Détails des taxes */}
            <div className="text-xs text-gray-600 mb-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Appliqué AIB ?</span>

                  <button
                    onClick={toggleAib}
                    type="button"
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition 
                      ${applyAib ? 'bg-blue-600' : 'bg-gray-300'}
                    `}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white transition 
                        ${applyAib ? 'translate-x-5' : 'translate-x-1'}
                      `}
                    />
                  </button>
                </div>

                <div className="flex justify-between">
                    <span>Sous-Total HT :</span>
                    <span className="font-medium">{formatPrice(subtotalHT)} FCFA</span>
                </div>
                <div className="flex justify-between text-red-600">
                    <span>TVA (0%) :</span>
                    <span className="font-medium">{formatPrice(0)} FCFA</span>
                </div>
                <div className="flex justify-between text-blue-600 font-bold">
                    <span>AIB ({aibRate * 100}%) :</span>
                    <span className="font-medium">{formatPrice(aibAmount)} FCFA</span>
                </div>
                {totalQuantity >= 100 && applyAib && (
                    <p className="text-[10px] text-gray-500 italic mt-1">
                        * AIB appliqué.
                    </p>
                )}
            </div>

            <div className="flex justify-between items-end mb-4 border-t pt-3">
              <span className="text-gray-500 font-medium">Total à payer</span>
              <div className="text-3xl font-black text-blue-900 leading-none">
                {formatPrice(totalTTC)} <span className="text-sm text-gray-400 font-normal">FCFA</span>
              </div>
            </div>

            <Button 
              variant="primary" 
              className="w-full py-4 text-lg shadow-blue-200 shadow-lg"
              disabled={cartItems.length === 0 || isSubmitting}
              onClick={handleCheckout}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Traitement...
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  Facturer et Enregistrer
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default SalesPage;