import React from "react";
import {
  FileText,
  Package,
  CreditCard,
  Box,
  Users,
  UserCheck,
  Shield,
  Store,
  Calendar
} from "lucide-react";
import { useAuth } from "../context/AuthContext";


// Import des pages
import ApprovisionnementPage from "../pages/ApprovisionnementPage";
import HistoriqueVentesPage from "../pages/HistoriqueVentesPage";
import ClientsPage from "../pages/ClientsPage";
import SuppliersPage from "../pages/SuppliersPage";
import RolesPermissionsPage from "../pages/RolesPermissionsPage";
import SalesPage from "../pages/SalesPage";
import UsersPage from "../pages/Users";
import StockPage from "../pages/StockPage";
import MagasinPage from "./Magasin";
import DailyReportPage from "./DailyReportPage";

// Composant dynamique pour afficher la bonne page
const DynamicPage = ({ id, onOpenTab }) => {
  switch (id) {
    case "home":
      return <DashboardHome onOpenTab={onOpenTab} />;
    case "facture-vente":
      return <SalesPage />;
    case "approvisionnement":
      return <ApprovisionnementPage />;
    case "historique-vente":
      return <HistoriqueVentesPage />;
    case "magasins":
      return <MagasinPage />;
    case "produits":
      return <StockPage />;
    case "clients":
      return <ClientsPage />;
    case "fournisseurs":
      return <SuppliersPage />;
    case "assistants":
      return <UsersPage />;
    case "roles-permissions":
      return <RolesPermissionsPage />;
    case "point-jounalier":
      return <DailyReportPage />;
    default:
      return <div>Page non trouvée</div>;
  }
};

const DashboardHome = ({ onOpenTab }) => {

  const { auth, hasPermission } = useAuth();
  const menus = [
    { id: "facture-vente", title: "Facture de vente", permission: 'ventes.create', icon: <FileText size={44} />, color: "bg-blue-600", hoverColor: "hover:bg-blue-700" },
    { id: "approvisionnement", title: "Approvisionnement", permission: 'approvisionnement.create', icon: <Package size={44} />, color: "bg-green-600", hoverColor: "hover:bg-green-700" },
    { id: "point-jounalier", title: "Point Journalier", permission: 'vente.view', icon: <Calendar size={44} />, color: "bg-teal-600", hoverColor: "hover:bg-teal-700" },
    { id: "historique-vente", title: "Historique de vente", permission: 'ventes.view', icon: <CreditCard size={44} />, color: "bg-purple-600", hoverColor: "hover:bg-purple-700" },
    { id: "magasins", title: "Magasins & Familles", permission: 'magasins.view', icon: <Store size={44} />, color: "bg-blue-600", hoverColor: "hover:bg-blue-700" },
    { id: "produits", title: "Produits", permission: 'articles.view', icon: <Box size={44} />, color: "bg-orange-600", hoverColor: "hover:bg-orange-700" },
    { id: "clients", title: "Clients", permission: 'clients.view', icon: <Users size={44} />, color: "bg-pink-600", hoverColor: "hover:bg-pink-700" },
    { id: "fournisseurs", title: "Fournisseurs", permission: 'fournisseur.view', icon: <UserCheck size={44} />, color: "bg-teal-600", hoverColor: "hover:bg-teal-700" },
    { id: "assistants", title: "Assistants", permission: 'users.view', icon: <Users size={44} />, color: "bg-indigo-600", hoverColor: "hover:bg-indigo-700" },
    { id: "roles-permissions", title: "Rôle & Permissions", permission: 'roles.view', icon: <Shield size={44} />, color: "bg-red-600", hoverColor: "hover:bg-red-700" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Bannière de bienvenue */}
      <div className="bg-blue-600 rounded-2xl p-8 mb-8 shadow-xl text-white">
        <div>
          <h2 className="text-3xl font-bold mb-1">Bienvenue, {auth.user.prenom} !</h2>
          <p className="text-blue-100 text-lg">Tableau de bord - <span className="font-bold">LA MADONE</span> </p>
        </div>
      </div>

      {/* Grille des menus */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {menus.map((menu) => (
          hasPermission(menu.permission) && (
          <div
            key={menu.id}
            onClick={() => onOpenTab(menu.id, menu.title)}
            className={`group relative overflow-hidden ${menu.color} rounded-xl p-5 shadow-md 
                       hover:shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-105 ${menu.hoverColor}`}
          >
            {/* Icône */}
            <div className="flex flex-col items-center justify-center text-center h-full min-h-[120px]">
              <div className="text-white mb-3 transform transition-transform duration-300 group-hover:scale-110">
                {menu.icon}
              </div>
              <p className="font-semibold text-white text-base leading-tight">
                {menu.title}
              </p>
            </div>

            {/* Effet décoratif subtil */}
            <div className="absolute -right-6 -top-6 w-20 h-20 bg-white opacity-10 rounded-full"></div>
          </div>
        )))}
      </div>
    </div>
  );
};

export default DashboardHome;
export { DynamicPage };
