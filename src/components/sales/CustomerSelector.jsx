import {Users, UserPlus, User, ChevronDown, Check, Phone, FileText} from 'lucide-react';
import { useState, useEffect } from 'react';
import clientService from '../../services/clientService';


const CustomerSelector = ({ onSelectClient = () => {}, selectedClient, onNewClientDataChange }) => {
  const [isRegistered, setIsRegistered] = useState(true); // Changement : Démarre sur 'Répertoire'
  const [clients, setClients] = useState([]);
  const [selectedId, setSelectedId] = useState("");

  // Nouveaux états pour le mode "Nouveau Client"
  const [newClientData, setNewClientData] = useState({ nom: "", telephone: "", ifu: "" });


  // ----------------------
  // 🔵 Chargement des clients depuis l'API
  // ----------------------
  useEffect(() => {
    clientService
      .getAll()
      .then((response) => setClients(response.data))
      .catch(console.error);
  }, []);

  // ----------------------
  // 🔵 Logique de basculement et d'initialisation
  // ----------------------
  const handleToggle = (mode) => {
    setIsRegistered(mode);
    setSelectedId("");
    onSelectClient(null); // Réinitialise le client sélectionné
    setNewClientData({ nom: "", telephone: "", ifu: "" }); // Réinitialise les données du nouveau client
    onNewClientDataChange(null); // Informe le parent
  };

  const handleSelect = (e) => {
    const id = e.target.value;
    setSelectedId(id);
    const client = clients.find((c) => c.id == id);
    onSelectClient(client); // Informe le parent
  };

  const handleNewClientChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...newClientData, [name]: value };
    setNewClientData(updatedData);
    // Informe le parent des changements pour la validation et l'AIB
    onNewClientDataChange(updatedData);
  };
  
  // Transmet les données initiales du nouveau client si l'onglet est Nouveau
  useEffect(() => {
      if (!isRegistered) {
          onNewClientDataChange(newClientData);
      }
  }, [isRegistered]);


  // ----------------------
  // 🔵 Style input partagé
  // ----------------------
  const inputStyle =
    "w-full pl-10 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm font-medium text-gray-700 outline-none transition-all duration-200 placeholder:text-gray-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border-2 ring-2 border-blue-400 w-full mb-4">
      {/* Switch Répertoire / Nouveau */}
      <div className="flex items-center bg-blue-500 p-1 rounded-lg w-full mb-4">
        <button
          onClick={() => handleToggle(true)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-semibold ${
            isRegistered
              ? "bg-white text-blue-600 shadow-sm border border-gray-200"
              : "text-white"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Répertoire</span>
        </button>

        <button
          onClick={() => handleToggle(false)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-semibold ${
            !isRegistered
              ? "bg-white text-blue-600 shadow-sm border border-gray-200"
              : "text-white"
          }`}
        >
          <UserPlus className="w-4 h-4" />
          <span>Nouveau</span>
        </button>
      </div>

      {/* Zone dynamique */}
      <div className="transition-all duration-300">
        {isRegistered ? (
          // ----------------------------
          // 🔵 MODE : CLIENT RÉPERTORIÉ
          // ----------------------------
          <div className="relative">
            <div className="relative group">
              <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <select
                value={selectedId}
                onChange={handleSelect}
                className={`${inputStyle} appearance-none cursor-pointer`}
              >
                <option value="">Rechercher un client...</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nom} {c.ifu ? `(IFU: ${c.ifu})` : ""}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            {/* Petit badge lorsqu'un client est sélectionné */}
            {selectedId && (
              <div className="mt-3 flex items-center gap-2 text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg border border-green-200">
                <Check className="w-3 h-3" />
                <span className="font-medium">Client sélectionné</span>
                {clients.find((c) => c.id == selectedId)?.ifu && (
                  <span className="ml-auto font-mono opacity-75">
                    IFU: {clients.find((c) => c.id == selectedId)?.ifu}
                  </span>
                )}
              </div>
            )}
          </div>
        ) : (
          // ----------------------------
          // 🔵 MODE : NOUVEAU CLIENT
          // ----------------------------
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Nom */}
            <div className="md:col-span-5 relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input 
                type="text" 
                placeholder="Nom complet" 
                className={inputStyle} 
                name="nom"
                value={newClientData.nom}
                onChange={handleNewClientChange}
              />
            </div>

            {/* Téléphone */}
            <div className="md:col-span-4 relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input 
                type="tel" 
                placeholder="Téléphone" 
                className={inputStyle} 
                name="telephone"
                value={newClientData.telephone}
                onChange={handleNewClientChange}
              />
            </div>

            {/* IFU */}
            <div className="md:col-span-3 relative">
              <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input
                type="text"
                maxLength={13}
                placeholder="IFU (Opt.)"
                className={inputStyle}
                name="ifu"
                value={newClientData.ifu}
                onChange={handleNewClientChange}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default CustomerSelector;