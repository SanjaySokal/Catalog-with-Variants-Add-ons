import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AddProductType from './pages/admin/AddProductType';
import AddProduct from './pages/admin/AddProduct';
import AddVariant from './pages/admin/AddVariant';
import AddAddOn from './pages/admin/AddAddOn';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Public routes with navbar */}
        <Route path="/" element={
          <>
            <Navbar />
            <main><CatalogPage /></main>
          </>
        } />
        <Route path="/product/:id" element={
          <>
            <Navbar />
            <main><ProductDetailPage /></main>
          </>
        } />

        {/* Admin routes (AdminLayout includes its own navigation) */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/product-types/add" element={<AddProductType />} />
        <Route path="/admin/products/add" element={<AddProduct />} />
        <Route path="/admin/variants/add" element={<AddVariant />} />
        <Route path="/admin/add-ons/add" element={<AddAddOn />} />
      </Routes>
    </div>
  );
};

export default App;
