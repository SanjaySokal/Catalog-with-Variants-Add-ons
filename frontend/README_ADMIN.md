# Admin Panel Documentation

## Overview
The admin panel provides a comprehensive interface for managing your product catalog. It includes pages for adding product types, products, variants, and add-ons.

## Access
- **URL**: `http://localhost:5173/admin`
- **Navigation**: Click the "🛠️ Admin" link in the top navigation bar

## Admin Features

### 1. Admin Dashboard (`/admin`)
- **Overview statistics**: Shows counts of product types, products, variants, and add-ons
- **Quick action cards**: Direct links to all admin functions
- **Real-time data**: Automatically fetches and displays current catalog statistics

### 2. Add Product Type (`/admin/product-types/add`)
- **Purpose**: Create new product categories (e.g., Food, Electronics, Apparel)
- **Required fields**: Product Type Name
- **Optional fields**: Description
- **Features**: Form validation, error handling, success notifications

### 3. Add Product (`/admin/products/add`)
- **Purpose**: Create new products within existing product types
- **Required fields**: Product Name, Product Type
- **Optional fields**: Description, Image URLs
- **Features**: 
  - Dropdown selection of existing product types
  - Multiple image URL support (add/remove dynamically)
  - Form validation and error handling

### 4. Add Product Variant (`/admin/variants/add`)
- **Purpose**: Create variants of existing products (size, color, price variations)
- **Required fields**: Product, Price, Stock Quantity, SKU
- **Optional fields**: Size, Color
- **Features**:
  - Dropdown selection of existing products
  - Auto-generate SKU button
  - Price and stock validation
  - Unique SKU enforcement

### 5. Add Product Add-on (`/admin/add-ons/add`)
- **Purpose**: Create add-ons for food items only (e.g., pizza toppings, burger extras)
- **Required fields**: Food Product, Add-on Name, Price
- **Optional fields**: Description
- **Features**:
  - Filtered to show only food products
  - Availability toggle
  - Price validation
  - Clear information about food-only restriction

## Navigation
- **Admin Sidebar**: Left-side navigation menu available on all admin pages
- **Breadcrumb navigation**: Easy navigation between admin functions
- **Back to Catalog**: Quick link to return to the public catalog

## Form Features
- **Validation**: Client-side validation for all required fields
- **Error handling**: Clear error messages for API failures
- **Success notifications**: Confirmation messages with auto-redirect
- **Loading states**: Disabled buttons and loading indicators during submissions
- **Auto-generation**: SKU generation for product variants

## API Integration
All admin forms integrate with the existing backend API:
- `POST /api/product-types` - Create product types
- `POST /api/products` - Create products  
- `POST /api/product-variants` - Create variants
- `POST /api/add-ons` - Create add-ons
- `GET /api/products` - Fetch products for dropdowns
- `GET /api/product-types` - Fetch product types for dropdowns

## Design
- **Consistent styling**: Uses the same Tailwind CSS design system
- **Responsive layout**: Works on desktop and mobile devices
- **Clean interface**: Simple, intuitive forms with clear labeling
- **User feedback**: Visual indicators for form state and validation

## Usage Flow
1. **Start at Dashboard**: View overview and statistics
2. **Create Product Types**: Add categories first (Food, Electronics, etc.)
3. **Add Products**: Create products within the types
4. **Add Variants**: Create size/color/price variations
5. **Add Add-ons**: Add extras for food items only

## Error Handling
- **Network errors**: Graceful handling of API failures
- **Validation errors**: Real-time client-side validation
- **User feedback**: Clear error messages and success notifications
- **Form persistence**: Data retained on validation errors
