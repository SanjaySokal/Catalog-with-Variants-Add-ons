import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const getPriceRange = () => {
    if (product.variants.length === 0) return 'Price not available';
    
    const prices = product.variants.map(v => parseFloat(v.price.toString()));
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    
    if (minPrice === maxPrice) {
      return `$${minPrice.toFixed(2)}`;
    }
    return `$${minPrice.toFixed(2)} - $${maxPrice.toFixed(2)}`;
  };

  const hasAddOns = product.addOns && product.addOns.length > 0;
  const isFoodItem = product.productType.name.toLowerCase() === 'food';

  const [imageError, setImageError] = React.useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const getTypeEmoji = (typeName: string) => {
    const emojis = {
      food: '🍕',
      apparel: '👕',
      electronics: '📱'
    };
    return emojis[typeName.toLowerCase() as keyof typeof emojis] || '📦';
  };

  return (
    <Link 
      to={`/product/${product.id}`} 
      className="block bg-white border border-gray-200 rounded hover:shadow-md transition-shadow"
    >
      <div className="h-40 bg-gray-100 flex items-center justify-center">
        {product.images && product.images.length > 0 && !imageError ? (
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
        ) : (
          <div className="text-center">
            <div className="text-4xl mb-2">{getTypeEmoji(product.productType.name)}</div>
            <span className="text-sm text-gray-400">No Image</span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {product.productType.name}
          </span>
          {isFoodItem && hasAddOns && (
            <span className="text-xs text-green-600">Add-ons</span>
          )}
        </div>
        
        <h3 className="font-medium text-gray-900 mb-1">
          {product.name}
        </h3>
        
        {product.description && (
          <p className="text-sm text-gray-600 mb-3">
            {product.description.length > 80 
              ? `${product.description.substring(0, 80)}...` 
              : product.description
            }
          </p>
        )}
        
        <div className="space-y-1">
          <div className="font-semibold text-gray-900">
            {getPriceRange()}
          </div>
          <div className="text-xs text-gray-500">
            {product.variants.length} variant{product.variants.length !== 1 ? 's' : ''} available
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
