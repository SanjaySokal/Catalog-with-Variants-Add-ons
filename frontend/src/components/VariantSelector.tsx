import React from 'react';
import { ProductVariant } from '../types';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariant: ProductVariant | null;
  onVariantSelect: (variant: ProductVariant) => void;
}

const VariantSelector: React.FC<VariantSelectorProps> = ({
  variants,
  selectedVariant,
  onVariantSelect,
}) => {
  if (variants.length === 0) {
    return (
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">Variants</h3>
        <p className="text-gray-600">No variants available.</p>
      </div>
    );
  }

  return (
    <div className="mb-6">
      <h3 className="font-semibold text-gray-900 mb-3">Variants</h3>
      <div className="space-y-2">
        {variants.map(variant => (
          <div
            key={variant.id}
            className={`p-3 border rounded cursor-pointer ${
              selectedVariant?.id === variant.id 
                ? 'border-gray-900 bg-gray-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onVariantSelect(variant)}
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="flex items-center gap-3 text-sm">
                  {variant.size && <span>Size: {variant.size}</span>}
                  {variant.color && <span>Color: {variant.color}</span>}
                  {!variant.size && !variant.color && <span>Standard</span>}
                </div>
                <div className="text-xs text-gray-500 mt-1">SKU: {variant.sku}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold">${parseFloat(variant.price.toString()).toFixed(2)}</div>
                <div className={`text-xs ${variant.stock > 0 ? 'text-gray-500' : 'text-red-500'}`}>
                  {variant.stock > 0 ? `${variant.stock} in stock` : 'Out of stock'}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VariantSelector;
