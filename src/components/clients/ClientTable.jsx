import {Edit, Trash} from 'lucide-react';

const ClientTable = ({ clients, onEdit, onDelete }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden">

    {/* TABLE visible uniquement sur >= md */}
    <table className="w-full hidden md:table">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-6 py-4 text-left">Nom</th>
          <th className="px-6 py-4 text-left">Contact</th>
          <th className="px-6 py-4 text-left">IFU</th>
          <th className="px-6 py-4 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {clients.map((c) => (
          <tr key={c.id} className="border-b hover:bg-gray-50">
            <td className="px-6 py-3">{c.nom}</td>
            <td className="px-6 py-3">{c.contact}</td>
            <td className="px-6 py-3">{c.ifu || <span className="text-gray-400">—</span>}</td>
            <td className="px-6 py-3">
              <button onClick={() => onEdit(c)} className="text-blue-600 mr-2">
                <Edit size={18} />
              </button>
              {/* <button onClick={() => onDelete(c)} className="text-red-600">
                <Trash size={18} />
              </button> */}
            </td>
          </tr>
        ))}
      </tbody>
    </table>

    {/* CARDS visibles uniquement sur mobile */}
    <div className="md:hidden divide-y">
      {clients.map((c) => (
        <div key={c.id} className="p-4 flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">{c.nom}</h3>
            <div>
              <button onClick={() => onEdit(c)} className="text-blue-600 mr-3">
                <Edit size={20} />
              </button>
              <button onClick={() => onDelete(c)} className="text-red-600">
                <Trash size={20} />
              </button>
            </div>
          </div>

          <p className="text-gray-600 text-sm">
            <span className="font-medium">Contact:</span> {c.contact}
          </p>
          <p className="text-gray-600 text-sm">
            <span className="font-medium">IFU:</span> {c.ifu || "—"}
          </p>
        </div>
      ))}
    </div>

    {clients.length === 0 && (
      <div className="text-center py-10 text-gray-500">Aucun client trouvé</div>
    )}
  </div>
);
export default ClientTable;