
import { useState, useEffect, useRef } from 'react';
import { User, Bell, Menu, ChevronDown, Settings, LogOut, UserCircle } from 'lucide-react';

const Navbar = ({ userName = "Admin", userRole = "Administrateur", onMenuClick }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Fermer le dropdown si on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <header className="fixed top-0 left-0 md:left-64 right-0 h-16 bg-white shadow-md 
                     flex items-center justify-between px-4 md:px-6 z-30">
      {/* Section gauche */}
      <div className="flex items-center space-x-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden text-gray-700 hover:text-blue-600 hover:bg-gray-100 
                   p-2 rounded-lg transition-all duration-200"
          aria-label="Ouvrir le menu"
        >
          <Menu size={24} />
        </button>
        
        <h1 className="text-lg md:text-xl font-semibold text-gray-800">
          Tableau de Bord
        </h1>
      </div>

      {/* Section droite */}
      <div className="flex items-center space-x-3 md:space-x-6">
        {/* Bouton notifications */}
        <button className="relative text-gray-600 hover:text-blue-600 hover:bg-gray-100 
                         p-2 rounded-lg transition-all duration-200">
          <Bell size={22} />
          <span className="absolute top-1 right-1 bg-red-500 text-white text-xs 
                         rounded-full w-5 h-5 flex items-center justify-center 
                         font-semibold shadow-lg">
            3
          </span>
        </button>

        {/* Profil utilisateur avec dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={toggleDropdown}
            className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 
                      rounded-full px-3 py-2 transition-all duration-200 cursor-pointer"
          >
            <User size={18} className="text-gray-600" />
            <span className="text-gray-700 font-medium text-sm md:text-base hidden sm:inline">
              {userName}
            </span>
            <ChevronDown 
              size={16} 
              className={`text-gray-600 transition-transform duration-200 hidden sm:inline
                         ${isDropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Menu déroulant */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg 
                          border border-gray-200 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
              {/* Informations utilisateur */}
              <div className="px-4 py-3 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 rounded-full p-2">
                    <User size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{userName}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{userRole}</p>
                  </div>
                </div>
              </div>

              {/* Options du menu */}
              <div className="py-1">
                <button 
                  className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-700 
                           hover:bg-gray-50 transition-colors duration-150"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <UserCircle size={18} className="text-gray-500" />
                  <span>Mon profil</span>
                </button>

                <button 
                  className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-700 
                           hover:bg-gray-50 transition-colors duration-150"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <Settings size={18} className="text-gray-500" />
                  <span>Paramètres</span>
                </button>
              </div>

              {/* Déconnexion */}
              <div className="border-t border-gray-100 pt-1">
                <button 
                  className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-red-600 
                           hover:bg-red-50 transition-colors duration-150"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <LogOut size={18} />
                  <span>Déconnexion</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
export default Navbar;
