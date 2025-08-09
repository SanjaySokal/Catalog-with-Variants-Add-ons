import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { ProductVariant, AddOn, SelectedAddOn } from '../types';
import VariantSelector from '../components/VariantSelector';
import AddOnSelector from '../components/AddOnSelector';
import PriceSummary from '../components/PriceSummary';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const productId = id ? parseInt(id) : 0;
  const { product, loading, error } = useProduct(productId);
  
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<SelectedAddOn[]>([]);
  const [imageError, setImageError] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      if (product.variants.length > 0) {
        setSelectedVariant(product.variants[0]);
      }
      
      if (product.addOns) {
        setSelectedAddOns(
          product.addOns.map(addOn => ({
            addOn,
            selected: false,
          }))
        );
      }
    }
  }, [product]);

  const handleVariantSelect = (variant: ProductVariant) => {
    setSelectedVariant(variant);
  };

  const handleAddOnToggle = (addOn: AddOn) => {
    setSelectedAddOns(prev =>
      prev.map(item =>
        item.addOn.id === addOn.id
          ? { ...item, selected: !item.selected }
          : item
      )
    );
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center text-red-600">{error || 'Product not found'}</div>
      </div>
    );
  }

  const isFoodItem = product.productType.name.toLowerCase() === 'food';
  const hasAddOns = isFoodItem && product.addOns && product.addOns.length > 0;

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
    <div className="max-w-6xl mx-auto px-4 py-6">
      <Link to="/" className="text-blue-600 hover:text-blue-800 mb-6 inline-block">
        ← Back to Catalog
      </Link>

      <div className="bg-white border border-gray-200 rounded overflow-hidden">
        <div className="md:grid md:grid-cols-2">
          {/* Product Image */}
          <div className="h-64 md:h-96 bg-gray-100 flex items-center justify-center">
            {product.images && product.images.length > 0 && !imageError ? (
              <img 
                src={product.images[0]} 
                alt={product.name}
                className="w-full h-full object-cover"
                onError={handleImageError}
              />
            ) : (
              <div className="text-center">
                <div className="text-6xl mb-4">{getTypeEmoji(product.productType.name)}</div>
                <span className="text-gray-400">No Image Available</span>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="p-6">
            <div className="mb-6">
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {product.productType.name}
              </span>
              <h1 className="text-2xl font-bold text-gray-900 mt-2 mb-3">
                {product.name}
              </h1>
              {product.description && (
                <p className="text-gray-600">
                  {product.description}
                </p>
              )}
            </div>

            <VariantSelector
              variants={product.variants}
              selectedVariant={selectedVariant}
              onVariantSelect={handleVariantSelect}
            />

            {hasAddOns && (
              <AddOnSelector
                addOns={product.addOns}
                selectedAddOns={selectedAddOns}
                onAddOnToggle={handleAddOnToggle}
              />
            )}

            <PriceSummary
              selectedVariant={selectedVariant}
              selectedAddOns={selectedAddOns}
            />

            {isFoodItem && !hasAddOns && (
              <div className="bg-gray-50 border border-gray-200 rounded p-4 text-center mt-6">
                <div className="text-gray-600">No add-ons available for this food item</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
