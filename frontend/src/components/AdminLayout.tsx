import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();

  const adminMenuItems = [
    { path: '/admin', label: 'Dashboard', exact: true },
    { path: '/admin/product-types/add', label: 'Add Product Type' },
    { path: '/admin/products/add', label: 'Add Product' },
    { path: '/admin/variants/add', label: 'Add Variant' },
    { path: '/admin/add-ons/add', label: 'Add Add-on' },
  ];

  const isActive = (path: string, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link to="/admin" className="text-xl font-bold text-gray-900">
                🛠️ Admin Panel
              </Link>
              <Link to="/" className="text-sm text-blue-600 hover:text-blue-800">
                ← Back to Catalog
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="lg:grid lg:grid-cols-4 lg:gap-6">
          {/* Admin Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Admin Menu</h3>
              <nav className="space-y-2">
                {adminMenuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-3 py-2 text-sm rounded-md transition-colors ${
                      isActive(item.path, item.exact)
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 mt-6 lg:mt-0">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
