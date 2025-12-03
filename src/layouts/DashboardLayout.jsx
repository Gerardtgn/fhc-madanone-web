import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar avec gestion de l'état */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col md:ml-64 transition-all duration-300">
        {/* Navbar avec bouton menu */}
        <Navbar userName="SESSI Junior" onMenuClick={toggleSidebar} />

        {/* Contenu des pages avec padding responsive */}
        <main className="mt-16 p-4 md:p-6 lg:p-8 overflow-y-auto flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;