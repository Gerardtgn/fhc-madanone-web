import React from 'react';
import Button from '../common/Button';

const CartSummary = ({ subtotal, tax, total, onCheckout, cartIsEmpty }) => {
  return (
    <div className="p-4 border-t-2 border-gray-100">
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">Sous-total (HT)</span>
          <span className="font-medium">{subtotal.toFixed(2)} FCFA</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Taxes (TVA 20%)</span>
          <span className="font-medium">{tax.toFixed(2)} FCFA </span>
        </div>
        <div className="flex justify-between text-lg font-bold text-gray-900">
          <span>Total (TTC)</span>
          <span>{total.toFixed(2)} FCFA</span>
        </div>
      </div>
      <Button
        onClick={onCheckout}
        disabled={cartIsEmpty}
        className="w-full mt-4 text-lg"
        variant='success'
      >
        Facturer et Payer
      </Button>
    </div>
  );
};

export default CartSummary;