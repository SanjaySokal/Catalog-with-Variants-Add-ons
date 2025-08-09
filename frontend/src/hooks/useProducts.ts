import { useState, useEffect } from 'react';
import { Product, ProductType } from '../types';
import { productAPI, productTypeAPI } from '../services/api';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [productTypes, setProductTypes] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const [productsData, typesData] = await Promise.all([
        productAPI.getAll(),
        productTypeAPI.getAll(),
      ]);
      setProducts(productsData);
      setProductTypes(typesData);
    } catch (err) {
      setError('Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductsByType = async (typeId: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await productAPI.getByType(typeId);
      setProducts(data);
    } catch (err) {
      setError('Failed to fetch products by type');
      console.error('Error fetching products by type:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    productTypes,
    loading,
    error,
    fetchProducts,
    fetchProductsByType,
  };
};

export const useProduct = (id: number) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productAPI.getById(id);
        setProduct(data);
      } catch (err) {
        setError('Failed to fetch product');
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  return { product, loading, error };
};
