import React, { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import TypeFilter from '../components/TypeFilter';

const CatalogPage: React.FC = () => {
  const { products, productTypes, loading, error, fetchProducts, fetchProductsByType } = useProducts();
  const [selectedTypeId, setSelectedTypeId] = useState<number | null>(null);

  const handleTypeSelect = async (typeId: number | null) => {
    setSelectedTypeId(typeId);
    if (typeId === null) {
      await fetchProducts();
    } else {
      await fetchProductsByType(typeId);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div>
      <TypeFilter
        productTypes={productTypes}
        selectedTypeId={selectedTypeId}
        onTypeSelect={handleTypeSelect}
      />
      
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Products ({products.length})
          </h1>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500">No products found</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CatalogPage;
