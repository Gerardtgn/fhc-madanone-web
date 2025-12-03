import React, { useState, useEffect } from "react";
import { X, MoreHorizontal, LogOut, Menu, User } from "lucide-react";
import userService from "../services/userService";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import logo from '../assets/logo.png'

const HeaderMenuTabsResponsive = ({ tabs, activeTab, onSelect, onClose }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const {auth, logout } = useAuth();
  const navigate = useNavigate();
  // Gérer la responsivité dynamique
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {

    userService.logout();
    logout();
    navigate('/login');
  }

  return (
    <header className="bg-blue-600 shadow-lg sticky top-0 z-50">
      {/* Barre supérieure */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-blue-500/30">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-28 bg-white rounded-lg flex items-center justify-center shadow-md">
            <img src={logo} alt="la madone" />
          </div>
          {/* <div className="hidden sm:block">
            <h1 className="text-white font-bold text-lg tracking-wide">
              LA MADONE
            </h1>
            <p className="text-blue-100 text-xs">Gestion Supermarché</p>
          </div> */}
        </div>

        {/* Bouton menu mobile */}
        {isMobile ? (
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2 hover:bg-blue-500/30 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        ) : (
          // Profil + déconnexion (desktop)
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-blue-500/30 px-4 py-2 rounded-lg">
              <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                <User />
              </div>
              <div className="">
                <p className="text-white font-semibold text-sm">{auth.user.nom} {auth.user.prenom}</p>
                <p className="text-blue-100 text-xs">{auth.user.role}</p>
              </div>
            </div>
            <button 
            onClick = {handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors shadow-md">
              <LogOut size={18} />
              <span className="text-sm font-medium">Déconnexion</span>
            </button>
          </div>
        )}
      </div>

      {/* Menu mobile déroulant */}
      {isMobile && mobileMenuOpen && (
        <div className="bg-blue-700 border-t border-blue-500/30 px-4 py-4 animate-slideDown">
          {/* Profil utilisateur */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-semibold">
              <User />
            </div>
            <div>
              <p className="text-white font-semibold">{auth.user.nom} {auth.user.prenom}</p>
              <p className="text-blue-100 text-xs">{auth.user.role}</p>
            </div>
          </div>

          {/* Liste des pages ouvertes */}
          <div className="bg-blue-600 rounded-lg overflow-hidden mb-3 border border-blue-500/40">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`flex justify-between items-center px-4 py-3 cursor-pointer transition-colors ${
                  tab.id === activeTab
                    ? "bg-blue-500/40 text-white font-semibold"
                    : "hover:bg-blue-500/20 text-blue-100"
                }`}
                onClick={() => {
                  onSelect(tab.id);
                  setMobileMenuOpen(false);
                }}
              >
                <span>{tab.title}</span>
                {tab.id !== "home" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onClose(tab.id);
                    }}
                    className="hover:text-red-400 transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Déconnexion */}
          <button
            onClick={handleLogout}
           className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors">
            <LogOut size={18} />
            <span>Déconnexion</span>
          </button>
        </div>
      )}

      {/* Barre des onglets (desktop uniquement) */}
      {/* Barre des onglets (desktop uniquement) */}
    {!isMobile && (
    <div className="bg-blue-50 border-t border-blue-100 flex space-x-2 overflow-x-auto no-scrollbar px-4 py-3">
        {tabs.map((tab) => (
        <div
            key={tab.id}
            onClick={() => onSelect(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 flex-shrink-0 rounded-lg cursor-pointer text-base font-medium transition-all duration-200 ${
            tab.id === activeTab
                ? "bg-white text-blue-700 border border-blue-300 shadow-md scale-105"
                : "bg-blue-100 text-gray-700 hover:bg-blue-200 hover:text-blue-800"
            }`}
        >
            <span className="whitespace-nowrap">{tab.title}</span>
            {tab.id !== "home" && (
            <button
                onClick={(e) => {
                e.stopPropagation();
                onClose(tab.id);
                }}
                className="hover:text-red-600 transition-colors ml-1"
            >
                <X size={18} />
            </button>
            )}
        </div>
        ))}
    </div>
    )}

    </header>
  );
};

export default HeaderMenuTabsResponsive;
