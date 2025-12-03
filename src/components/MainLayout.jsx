import React, { useState, useEffect } from "react";
import HeaderMenuTabsResponsive from "./HeaderMenuTabsResponsive";
import { DynamicPage } from "../pages/DashboardHome";

const MainLayout = () => {
  const [tabs, setTabs] = useState(() => {
    const savedTabs = JSON.parse(localStorage.getItem("tabs")) || [];
    if (savedTabs.length === 0) {
      return [{ id: "home", title: "Accueil" }];
    }
    return savedTabs;
  });

  const [activeTab, setActiveTab] = useState(
    localStorage.getItem("activeTab") || "home"
  );

  useEffect(() => {
    const serializableTabs = tabs.map(({ id, title }) => ({ id, title }));
    localStorage.setItem("tabs", JSON.stringify(serializableTabs));
    localStorage.setItem("activeTab", activeTab);
  }, [tabs, activeTab]);

  const currentTab = tabs.find((t) => t.id === activeTab);

  function handleOpenTab(tabId, title) {
    setTabs((prev) => {
      const exists = prev.some((t) => t.id === tabId);
      if (exists) return prev;
      return [...prev, { id: tabId, title }];
    });
    setActiveTab(tabId);
  }

  function handleCloseTab(tabId) {
    setTabs((prev) => prev.filter((t) => t.id !== tabId));
    if (activeTab === tabId) setActiveTab("home");
  }

  function handleSelectTab(tabId) {
    setActiveTab(tabId);
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* ====== HEADER ====== */}
      <HeaderMenuTabsResponsive
        tabs={tabs}
        activeTab={activeTab}
        onSelect={handleSelectTab}
        onClose={handleCloseTab}
      />

      {/* ====== CONTENU ====== */}
      <main className="flex-1 p-4 md:p-4 lg:p-2">
        {currentTab && <DynamicPage id={currentTab.id} onOpenTab={handleOpenTab} />}
      </main>

      {/* ====== FOOTER ====== */}
      <footer className="bg-white border-t border-gray-200 text-gray-600 text-sm py-4 px-6 flex flex-col sm:flex-row items-center justify-between">

        <p className="text-center sm:text-left">
          © {new Date().getFullYear()} <span className="font-semibold text-blue-600">La Madone</span>. Tous droits réservés.
        </p>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-2 sm:mt-0 items-center">
          <span className="hover:text-blue-600 transition-colors font-bold">
            Abomey Calavi - Bénin
          </span>

          {/* Signature FHC GROUP */}
          <span className="text-gray-500">
            Réalisé par <span className="font-bold text-blue-600">FHC GROUP</span>
          </span>
        </div>

      </footer>

    </div>
  );
};

export default MainLayout;
