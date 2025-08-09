import React from 'react';
import { ProductType } from '../types';

interface TypeFilterProps {
  productTypes: ProductType[];
  selectedTypeId: number | null;
  onTypeSelect: (typeId: number | null) => void;
}

const TypeFilter: React.FC<TypeFilterProps> = ({ 
  productTypes, 
  selectedTypeId, 
  onTypeSelect 
}) => {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2">
          <button
            className={`px-4 py-2 text-sm border rounded ${
              selectedTypeId === null 
                ? 'bg-gray-900 text-white border-gray-900' 
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
            onClick={() => onTypeSelect(null)}
          >
            All
          </button>
          {productTypes.map(type => (
            <button
              key={type.id}
              className={`px-4 py-2 text-sm border rounded ${
                selectedTypeId === type.id 
                  ? 'bg-gray-900 text-white border-gray-900' 
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => onTypeSelect(type.id)}
            >
              {type.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TypeFilter;
