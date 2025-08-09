# Product Catalog System

A full-stack catalog system with support for product variants and add-ons, built with Node.js, PostgreSQL, React, and TypeScript.

## 🚀 Features

### Backend (Node.js + Express + TypeScript)
- **Product Types**: Manage categories (Food, Apparel, Electronics)
- **Products**: Create products with descriptions, images, and type associations
- **Variants**: Handle size, color, price, stock, and SKU variations
- **Add-ons**: Food-specific extras like cheese, toppings, sauces
- **PostgreSQL Database**: Robust data storage with Sequelize ORM
- **RESTful API**: Complete CRUD operations for all entities

### Frontend (React + TypeScript)
- **Catalog Page**: Browse products grouped by type with filtering
- **Product Detail**: Interactive variant and add-on selection
- **Dynamic Pricing**: Real-time price updates based on selections
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Type Safety**: Full TypeScript integration

## 🏗️ Project Structure

```
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # API controllers
│   │   ├── models/         # Sequelize models
│   │   ├── routes/         # Express routes
│   │   ├── seeders/        # Database seeders
│   │   └── index.ts        # Server entry point
│   ├── package.json
│   └── README.md
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── styles/         # CSS styles
│   │   ├── types/          # TypeScript types
│   │   └── main.tsx        # React entry point
│   ├── package.json
│   └── README.md
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 1. Setup Database
Create a PostgreSQL database:
```sql
CREATE DATABASE catalog_db;
```

### 2. Backend Setup
```bash
cd backend
npm install

# Configure environment variables
cp .env
# Edit .env with your database credentials

# Start the backend server
npm run dev
```

The backend will be available at `http://localhost:3000`

### 3. Seed Initial Data (Optional)
```bash
cd backend
npx ts-node src/seeders/initialData.ts
```

This creates sample products with variants and add-ons for testing.

### 4. Frontend Setup
```bash
cd frontend
npm install

# Start the frontend development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📊 Database Schema

### Product Types
- Categories like Food, Apparel, Electronics
- Each product belongs to one type

### Products
- Basic product information (name, description, images)
- Belongs to a product type
- Has multiple variants and add-ons

### Product Variants
- Different versions of a product (size, color)
- Each variant has its own price, stock, and SKU
- Required for all products

### Add-ons
- Only available for Food type products
- Extra items like cheese, toppings, sauces
- Each add-on has a price and availability status

## 🔌 API Endpoints

### Product Types
- `GET /api/product-types` - List all types
- `POST /api/product-types` - Create new type
- `GET /api/product-types/:id` - Get specific type
- `PUT /api/product-types/:id` - Update type
- `DELETE /api/product-types/:id` - Delete type

### Products
- `GET /api/products` - List all products with variants/add-ons
- `GET /api/products/type/:typeId` - Get products by type
- `GET /api/products/:id` - Get specific product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Product Variants
- `GET /api/variants/product/:productId` - Get variants for product
- `POST /api/variants` - Create new variant
- `GET /api/variants/:id` - Get specific variant
- `PUT /api/variants/:id` - Update variant
- `DELETE /api/variants/:id` - Delete variant

### Add-ons
- `GET /api/add-ons` - List all add-ons
- `GET /api/add-ons/product/:productId` - Get add-ons for product
- `POST /api/add-ons` - Create new add-on (food items only)
- `GET /api/add-ons/:id` - Get specific add-on
- `PUT /api/add-ons/:id` - Update add-on
- `DELETE /api/add-ons/:id` - Delete add-on

## 🎯 Key Features

### Variant Selection
- Users can select different variants (size, color)
- Each variant has its own price and stock level
- Price updates dynamically based on selection

### Add-on Selection (Food Items Only)
- Food products can have add-ons (extra cheese, toppings, etc.)
- Users can select multiple add-ons
- Each add-on adds to the total price
- Only available for products with type "Food"

### Dynamic Pricing
- Base price from selected variant
- Additional costs from selected add-ons
- Real-time total price calculation
- Price breakdown showing all components

### Type-based Filtering
- Filter products by type (All, Food, Apparel, Electronics)
- Dedicated views for each product category
- Clear indication of add-on availability for food items

## 🛠️ Development

### Backend Development
```bash
cd backend
npm run dev    # Start with nodemon for auto-reload
npm run build  # Build TypeScript
npm start      # Start production server
```

### Frontend Development
```bash
cd frontend
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Database Operations
```bash
cd backend
npm run db:migrate  # Run migrations (if using)
npm run db:seed     # Run seeders (if using)
```

## 📱 Responsive Design

The frontend is fully responsive and optimized for:
- **Desktop**: Full feature set with multi-column layouts
- **Tablet**: Adapted layouts for medium screens
- **Mobile**: Single-column layout with touch-friendly controls

## 🔒 Production Considerations

For production deployment:

1. **Backend**:
   - Set `NODE_ENV=production`
   - Use environment variables for database credentials
   - Implement proper error logging
   - Add rate limiting and security middleware
   - Use a process manager like PM2

2. **Frontend**:
   - Build with `npm run build`
   - Serve static files with a web server (nginx, Apache)
   - Configure proper API endpoint URLs
   - Implement proper error boundaries

3. **Database**:
   - Use connection pooling
   - Implement proper backup strategies
   - Set up monitoring and alerts

## 🧪 Testing

The application includes sample data for testing:
- 3 Product Types: Food, Apparel, Electronics
- Sample products with variants and add-ons
- Food items with various add-ons (cheese, toppings, etc.)
- Apparel items with size and color variants
- Electronics with color variants

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.
