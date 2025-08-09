# Catalog Frontend

A React TypeScript frontend for the catalog system with product variants and add-ons.

## Features

- **Product Catalog**: Browse products grouped by type with filtering
- **Product Details**: View detailed product information with variants and add-ons
- **Dynamic Pricing**: Real-time price calculation for variants and add-ons
- **Responsive Design**: Works on desktop and mobile devices
- **Type Safety**: Full TypeScript integration

## Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on port 3000

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── AddOnSelector.tsx
│   ├── Navbar.tsx
│   ├── PriceSummary.tsx
│   ├── ProductCard.tsx
│   ├── TypeFilter.tsx
│   └── VariantSelector.tsx
├── hooks/              # Custom React hooks
│   └── useProducts.ts
├── pages/              # Page components
│   ├── CatalogPage.tsx
│   └── ProductDetailPage.tsx
├── services/           # API services
│   └── api.ts
├── styles/             # CSS styles
│   └── index.css
├── types/              # TypeScript type definitions
│   └── index.ts
├── App.tsx             # Main App component
└── main.tsx           # Entry point
```

## Key Features

### Catalog Page
- Display all products grouped by type
- Filter products by product type (Food, Apparel, Electronics)
- Show product cards with basic information and price ranges
- Indicate which food items have add-ons available

### Product Detail Page
- Display detailed product information
- Select product variants (size, color, etc.)
- For food items: select add-ons with checkboxes
- Real-time price calculation based on selected variant and add-ons
- Show stock availability and SKU information

### Dynamic Pricing
- Base price from selected variant
- Additional costs from selected add-ons
- Total price calculation in real-time
- Price breakdown showing individual components

## API Integration

The frontend communicates with the backend API running on `http://localhost:3000/api`. The Vite development server proxies API requests to avoid CORS issues.

### API Endpoints Used
- `GET /api/products` - Get all products
- `GET /api/products/type/:typeId` - Get products by type
- `GET /api/products/:id` - Get product details
- `GET /api/product-types` - Get all product types

## Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern CSS features
