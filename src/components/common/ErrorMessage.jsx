import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import Button from './Button';

const ErrorMessage = ({title, message, onClose }) => {
    if (!message) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
            <div className="bg-white p-6 rounded-xl shadow-2xl max-w-sm w-full transform transition-all duration-300 scale-100 border-t-4 border-red-500">
                <div className="flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0" />
                    <h3 className="text-lg font-bold text-red-600">{title}</h3>
                </div>
                <p className="mt-3 text-sm text-gray-700">{message}</p>
                <div className="mt-5 flex justify-end">
                    <Button onClick={onClose} variant="danger" className="bg-red-500 hover:bg-red-600 text-white">
                         Fermer
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ErrorMessage;