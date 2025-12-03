import { useState, useEffect, useRef } from "react";
import { FileDown, FileSpreadsheet, ChevronDown } from "lucide-react";

const ExportButtons = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleExportPDF = () => {
    console.log("Export en PDF déclenché");
    setIsOpen(false);
  };

  const handleExportExcel = () => {
    console.log("Export en Excel déclenché");
    setIsOpen(false);
  };

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  // Ferme le menu si on clique à l’extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bouton principal */}
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg 
                   hover:bg-green-700 transition-colors shadow-md"
      >
        <FileDown size={18} />
        <span className="hidden sm:inline">Exporter</span>
        <ChevronDown size={16} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 w-full text-left px-4 py-2 text-gray-700 
                       hover:bg-gray-100 transition-colors"
          >
            <FileDown size={16} className="text-red-600" />
            Exporter en PDF
          </button>
          <button
            onClick={handleExportExcel}
            className="flex items-center gap-2 w-full text-left px-4 py-2 text-gray-700 
                       hover:bg-gray-100 transition-colors"
          >
            <FileSpreadsheet size={16} className="text-green-600" />
            Exporter en Excel
          </button>
        </div>
      )}
    </div>
  );
};

export default ExportButtons;
