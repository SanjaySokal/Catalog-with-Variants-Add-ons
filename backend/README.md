# Catalog Backend API

A Node.js backend API for a catalog system with product variants and add-ons.

## Features

- **Product Types**: Manage different product categories (Food, Apparel, Electronics)
- **Products**: Create and manage products with images and descriptions
- **Product Variants**: Handle size, color, price, and stock variations
- **Add-ons**: Food-specific add-ons like extra cheese, toppings, etc.
- **PostgreSQL Database**: Robust data storage with Sequelize ORM

## Setup

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   Copy `.env.example` to `.env` and update the database configuration:
   ```env
   NODE_ENV=development
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=catalog_db
   DB_USER=postgres
   DB_PASSWORD=password
   ```

3. Create the PostgreSQL database:
   ```sql
   CREATE DATABASE catalog_db;
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. (Optional) Seed initial data:
   ```bash
   npm run ts-node src/seeders/initialData.ts
   ```

## API Endpoints

### Product Types
- `POST /api/product-types` - Create a product type
- `GET /api/product-types` - Get all product types
- `GET /api/product-types/:id` - Get product type by ID
- `PUT /api/product-types/:id` - Update product type
- `DELETE /api/product-types/:id` - Delete product type

### Products
- `POST /api/products` - Create a product
- `GET /api/products` - Get all products with variants and add-ons
- `GET /api/products/type/:typeId` - Get products by type
- `GET /api/products/:id` - Get product by ID
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Product Variants
- `POST /api/variants` - Create a product variant
- `GET /api/variants/product/:productId` - Get variants for a product
- `GET /api/variants/:id` - Get variant by ID
- `PUT /api/variants/:id` - Update variant
- `DELETE /api/variants/:id` - Delete variant

### Add-ons
- `POST /api/add-ons` - Create an add-on (food items only)
- `GET /api/add-ons` - Get all add-ons
- `GET /api/add-ons/product/:productId` - Get add-ons for a product
- `GET /api/add-ons/:id` - Get add-on by ID
- `PUT /api/add-ons/:id` - Update add-on
- `DELETE /api/add-ons/:id` - Delete add-on

## Database Schema

### Product Types
- id (Primary Key)
- name (Unique)
- description (Optional)
- timestamps

### Products
- id (Primary Key)
- name
- description (Optional)
- productTypeId (Foreign Key)
- images (Array of URLs)
- timestamps

### Product Variants
- id (Primary Key)
- productId (Foreign Key)
- size (Optional)
- color (Optional)
- price
- stock
- sku (Unique)
- timestamps

### Add-ons
- id (Primary Key)
- productId (Foreign Key)
- name
- description (Optional)
- price
- isAvailable
- timestamps

## Scripts

- `npm run dev` - Start development server with auto-reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Run database seeders
