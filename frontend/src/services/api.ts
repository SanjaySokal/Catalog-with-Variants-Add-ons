import axios from 'axios';
import { Product, ProductType, ProductVariant, AddOn } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Product Types API
export const productTypeAPI = {
  getAll: async (): Promise<ProductType[]> => {
    const response = await api.get('/product-types');
    return response.data;
  },

  getById: async (id: number): Promise<ProductType> => {
    const response = await api.get(`/product-types/${id}`);
    return response.data;
  },

  create: async (data: Omit<ProductType, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProductType> => {
    const response = await api.post('/product-types', data);
    return response.data;
  },
};

// Products API
export const productAPI = {
  getAll: async (): Promise<Product[]> => {
    const response = await api.get('/products');
    return response.data;
  },

  getById: async (id: number): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  getByType: async (typeId: number): Promise<Product[]> => {
    const response = await api.get(`/products/type/${typeId}`);
    return response.data;
  },

  create: async (data: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'productType' | 'variants' | 'addOns'>): Promise<Product> => {
    const response = await api.post('/products', data);
    return response.data;
  },
};

// Product Variants API
export const variantAPI = {
  getByProduct: async (productId: number): Promise<ProductVariant[]> => {
    const response = await api.get(`/variants/product/${productId}`);
    return response.data;
  },

  getById: async (id: number): Promise<ProductVariant> => {
    const response = await api.get(`/variants/${id}`);
    return response.data;
  },

  create: async (data: Omit<ProductVariant, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProductVariant> => {
    const response = await api.post('/variants', data);
    return response.data;
  },
};

// Add-ons API
export const addOnAPI = {
  getAll: async (): Promise<AddOn[]> => {
    const response = await api.get('/add-ons');
    return response.data;
  },

  getByProduct: async (productId: number): Promise<AddOn[]> => {
    const response = await api.get(`/add-ons/product/${productId}`);
    return response.data;
  },

  getById: async (id: number): Promise<AddOn> => {
    const response = await api.get(`/add-ons/${id}`);
    return response.data;
  },

  create: async (data: Omit<AddOn, 'id' | 'createdAt' | 'updatedAt'>): Promise<AddOn> => {
    const response = await api.post('/add-ons', data);
    return response.data;
  },
};

export default api;
