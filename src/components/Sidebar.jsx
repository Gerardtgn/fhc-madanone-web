import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Users, 
  Boxes, 
  ShoppingCart, 
  Truck, 
  ClipboardList, 
  ShieldCheck,
  LogOut, 
  X 
} from 'lucide-react';



const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
    onClose();
  };

  // Menus
  const menuItems = [
    { name: 'Tableau de bord', icon: Home, path: '/dashboard' },
    { name: 'Gestion des utilisateurs', icon: Users, path: '/users' },
    { name: 'Rôles & Permissions', icon: ShieldCheck, path: '/roles' },
    { name: 'Stock et Approvisionnement', icon: Boxes, path: '/stock' },
    { name: 'Vente et Facturation', icon: ShoppingCart, path: '/sales' },
    { name: 'Fournisseurs', icon: Truck, path: '/suppliers' },
    { name: 'Inventaire', icon: ClipboardList, path: '/inventory' },
  ];

  const handleNavClick = () => {
    // Ferme le sidebar sur mobile après navigation
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Overlay pour mobile - clique pour fermer */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* --- SIDEBAR (Structure améliorée) --- */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white 
        text-gray-800 shadow-xl z-50 transform transition-transform duration-300 ease-in-out
        flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        
        {/* Header avec bouton fermer pour mobile */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">SuperMarket</h2>
          <button 
            onClick={onClose}
            className="md:hidden text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition-colors"
            aria-label="Fermer le menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* --- NAVIGATION (Design modernisé) --- */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={handleNavClick}
                className={`flex items-center space-x-3 p-2.5 rounded-lg transition-all duration-200 text-sm ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm' // -- Style Actif Moderne
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium' // -- Style Inactif
                }`}
              >
                <Icon size={18} />
                <span className="truncate">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* --- SECTION BASSE (Déconnexion + Footer) --- */}
        <div className="p-4 border-t border-gray-200">
          {/* Bouton déconnexion */}
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 p-2.5 rounded-lg text-gray-600 hover:bg-red-50 
                       hover:text-red-600 transition-all duration-200 w-full text-sm font-medium"
          >
            <LogOut size={18} />
            <span className="font-medium">Déconnexion</span>
          </button>
          
          {/* Footer */}
          <div className="mt-4">
            <p className="text-xs text-gray-500 text-center">
              © 2024 SuperMarket
            </p>
          </div>
        </div>
        
      </div>
    </>
  );
};

export default Sidebar;