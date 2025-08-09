import React from 'react';
import { AddOn, SelectedAddOn } from '../types';

interface AddOnSelectorProps {
  addOns: AddOn[];
  selectedAddOns: SelectedAddOn[];
  onAddOnToggle: (addOn: AddOn) => void;
}

const AddOnSelector: React.FC<AddOnSelectorProps> = ({
  addOns,
  selectedAddOns,
  onAddOnToggle,
}) => {
  if (addOns.length === 0) {
    return null;
  }

  const isSelected = (addOn: AddOn) => {
    return selectedAddOns.some(selected => selected.addOn.id === addOn.id && selected.selected);
  };

  return (
    <div className="mb-6">
      <h3 className="font-semibold text-gray-900 mb-3">Add-ons</h3>
      <div className="space-y-2">
        {addOns.filter(addOn => addOn.isAvailable).map(addOn => (
          <label
            key={addOn.id}
            className={`flex items-center p-3 border rounded cursor-pointer ${
              isSelected(addOn) 
                ? 'border-gray-900 bg-gray-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <input
              type="checkbox"
              className="mr-3"
              checked={isSelected(addOn)}
              onChange={() => onAddOnToggle(addOn)}
            />
            <div className="flex-1">
              <div className="font-medium">{addOn.name}</div>
              {addOn.description && (
                <div className="text-sm text-gray-600">{addOn.description}</div>
              )}
            </div>
            <div className="font-semibold">
              +${parseFloat(addOn.price.toString()).toFixed(2)}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default AddOnSelector;
