import Button from "./Button";
import { XCircle } from "lucide-react";
const ConfirmModal = ({ open, onCancel, onConfirm }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[999]">
      <div className="bg-white rounded-xl p-6 w-[90%] max-w-md shadow-xl border border-gray-200 animate-fadeIn">
        <div className="flex items-center gap-3 mb-3">
          <XCircle className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-bold text-gray-800">Confirmation</h3>
        </div>

        <p className="text-sm text-gray-600 mb-6">
          Voulez-vous réellement faire opération ?
        </p>

        <div className="flex justify-end gap-3">
          <Button variant="danger" onClick={onCancel}>
            Annuler
          </Button>
          <Button variant="success" onClick={onConfirm}>
            Confirmer
          </Button>
        </div>
      </div>
    </div>
  );
};
export default ConfirmModal;