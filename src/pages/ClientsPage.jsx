import { useState, useEffect } from "react";
import { Plus,} from "lucide-react";
import clientService from "../services/clientService";
import ErrorMessage from "../components/common/ErrorMessage";
import SuccessMessage from "../components/common/SuccessMessage";
import DeleteConfirmModal from "../components/common/DeleteConfirmModal";
import ClientFormModal from "../components/clients/ClientFormModal";
import ClientTable from "../components/clients/ClientTable";

const ClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, client: null });
  const [alert, setAlert] = useState(null);
  const [errorTitle, setErrorTitle] = useState(null);
  const [alertSuccess, setAlertSuccess] = useState(null);
  const [successTitle, setSuccessTitle] = useState(null);

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const res = await clientService.getAll();
      setClients(res.data);
    } catch (err) {
      setErrorTitle('Erreur');
      setAlert('Les clients n\'ont pas pu être chargés');
    }
  };

  const handleSaveClient = async (data) => {
    try {
      if (editingClient) {
        await clientService.update(editingClient.id, data);
        setSuccessTitle('Succès');
        setAlertSuccess('Client modifié avec succès');
      } else {
        await clientService.create(data);
        setSuccessTitle('Succès');
        setAlertSuccess('client ajouté avec succès');
      }
      loadClients();
      setEditingClient(null);
    } catch (err) {
      setErrorTitle('Erreur');
      setAlert('Le client n\'a pu être ajouté');
    }
  };

  return (
    <div className="px-3 sm:px-6 lg:px-10 py-6">
      <SuccessMessage title={successTitle} message={alertSuccess} onClose={() => setAlertSuccess(null)} />
      <ErrorMessage title={errorTitle} message={alert} onClose={()=> setAlert(null)} />
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold">Gestion des clients</h1>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-3 bg-blue-600 text-white rounded-lg flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start"
        >
          <Plus size={20} />
          Ajouter un client
        </button>
      </div>

      <ClientTable
        clients={clients}
        onEdit={(c) => {
          setEditingClient(c);
          setIsModalOpen(true);
        }}
        onDelete={(c) => setDeleteConfirm({ isOpen: true, client: c })}
      />

      <ClientFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingClient(null);
        }}
        onSave={handleSaveClient}
        editingClient={editingClient}
      />

      <DeleteConfirmModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, client: null })}
        onConfirm={async () => {
          try {
            await clientService.delete(deleteConfirm.client.id);
            loadClients();
          } catch (err) {
            alert("Erreur suppression client.");
          }
          setDeleteConfirm({ isOpen: false, client: null });
        }}
        clientName={deleteConfirm.client?.nom}
      />
    </div>
  );
};

export default ClientsPage;
