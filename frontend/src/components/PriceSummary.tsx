import React from 'react';
import { ProductVariant, SelectedAddOn } from '../types';

interface PriceSummaryProps {
  selectedVariant: ProductVariant | null;
  selectedAddOns: SelectedAddOn[];
}

const PriceSummary: React.FC<PriceSummaryProps> = ({
  selectedVariant,
  selectedAddOns,
}) => {
  const variantPrice = selectedVariant ? parseFloat(selectedVariant.price.toString()) : 0;
  
  const addOnsPrice = selectedAddOns
    .filter(item => item.selected)
    .reduce((total, item) => total + parseFloat(item.addOn.price.toString()), 0);
  
  const totalPrice = variantPrice + addOnsPrice;

  if (!selectedVariant) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded p-4 text-center">
        <div className="text-gray-600">Please select a variant to see pricing</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 border border-gray-200 rounded p-4">
      <h3 className="font-semibold text-gray-900 mb-3">Price Summary</h3>
      
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span>Base Price</span>
          <span>${variantPrice.toFixed(2)}</span>
        </div>
        
        {selectedAddOns.filter(item => item.selected).map(item => (
          <div key={item.addOn.id} className="flex justify-between text-sm">
            <span>+ {item.addOn.name}</span>
            <span>+${parseFloat(item.addOn.price.toString()).toFixed(2)}</span>
          </div>
        ))}
      </div>
      
      <div className="border-t border-gray-300 pt-3 mb-3">
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="text-xs text-gray-500 space-y-1">
        <div>SKU: {selectedVariant.sku}</div>
        <div>Stock: {selectedVariant.stock > 0 ? `${selectedVariant.stock} available` : 'Out of stock'}</div>
      </div>
    </div>
  );
};

export default PriceSummary;
