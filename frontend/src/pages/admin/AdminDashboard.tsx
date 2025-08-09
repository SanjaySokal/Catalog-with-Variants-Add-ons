import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import api from '../../services/api';
import { Product, ProductType } from '../../types';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    productTypes: 0,
    products: 0,
    variants: 0,
    addOns: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [productsRes, productTypesRes] = await Promise.all([
        api.get('/products'),
        api.get('/product-types'),
      ]);

      const products: Product[] = productsRes.data;
      const productTypes: ProductType[] = productTypesRes.data;

      const totalVariants = products.reduce((sum, product) => sum + product.variants.length, 0);
      const totalAddOns = products.reduce((sum, product) => sum + (product.addOns?.length || 0), 0);

      setStats({
        productTypes: productTypes.length,
        products: products.length,
        variants: totalVariants,
        addOns: totalAddOns,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    {
      title: 'Add Product Type',
      description: 'Create a new product category',
      path: '/admin/product-types/add',
      icon: '📁',
      color: 'bg-blue-500',
    },
    {
      title: 'Add Product',
      description: 'Add a new product to the catalog',
      path: '/admin/products/add',
      icon: '📦',
      color: 'bg-green-500',
    },
    {
      title: 'Add Variant',
      description: 'Create product variants (size, color, etc.)',
      path: '/admin/variants/add',
      icon: '🔧',
      color: 'bg-purple-500',
    },
    {
      title: 'Add Add-on',
      description: 'Create add-ons for food items',
      path: '/admin/add-ons/add',
      icon: '➕',
      color: 'bg-orange-500',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your product catalog</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 font-semibold">📁</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Product Types</p>
                <p className="text-2xl font-bold text-gray-900">
                  {loading ? '...' : stats.productTypes}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 font-semibold">📦</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Products</p>
                <p className="text-2xl font-bold text-gray-900">
                  {loading ? '...' : stats.products}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600 font-semibold">🔧</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Variants</p>
                <p className="text-2xl font-bold text-gray-900">
                  {loading ? '...' : stats.variants}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <span className="text-orange-600 font-semibold">➕</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Add-ons</p>
                <p className="text-2xl font-bold text-gray-900">
                  {loading ? '...' : stats.addOns}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.path}
                to={action.path}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`${action.color} rounded-lg p-3 text-white text-xl group-hover:scale-110 transition-transform`}>
                    {action.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {action.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
