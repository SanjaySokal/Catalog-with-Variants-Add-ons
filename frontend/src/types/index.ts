export interface ProductType {
  id: number;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  productTypeId: number;
  images?: string[];
  createdAt: string;
  updatedAt: string;
  productType: ProductType;
  variants: ProductVariant[];
  addOns: AddOn[];
}

export interface ProductVariant {
  id: number;
  productId: number;
  size?: string;
  color?: string;
  price: number;
  stock: number;
  sku: string;
  createdAt: string;
  updatedAt: string;
}

export interface AddOn {
  id: number;
  productId: number;
  name: string;
  description?: string;
  price: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SelectedAddOn {
  addOn: AddOn;
  selected: boolean;
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  selectedAddOns: AddOn[];
  totalPrice: number;
}
