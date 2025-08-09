import { syncDatabase } from '../models';
import ProductType from '../models/ProductType';
import Product from '../models/Product';
import ProductVariant from '../models/ProductVariant';
import AddOn from '../models/AddOn';

export const seedInitialData = async () => {
  try {
    console.log('Seeding initial data...');

    // Create Product Types
    const foodType = await ProductType.create({
      name: 'Food',
      description: 'Food items including meals, snacks, and beverages',
    });

    const apparelType = await ProductType.create({
      name: 'Apparel',
      description: 'Clothing items including shirts, pants, and accessories',
    });

    const electronicsType = await ProductType.create({
      name: 'Electronics',
      description: 'Electronic devices and gadgets',
    });

    // Create Food Products
    const pizza = await Product.create({
      name: 'Margherita Pizza',
      description: 'Classic pizza with fresh tomatoes, mozzarella, and basil',
      productTypeId: foodType.id,
      images: ['https://picsum.photos/400/300?random=1'],
    });

    const burger = await Product.create({
      name: 'Classic Burger',
      description: 'Juicy beef patty with lettuce, tomato, and our special sauce',
      productTypeId: foodType.id,
      images: ['https://picsum.photos/400/300?random=2'],
    });

    // Create Apparel Products
    const tshirt = await Product.create({
      name: 'Cotton T-Shirt',
      description: 'Comfortable 100% cotton t-shirt',
      productTypeId: apparelType.id,
      images: ['https://picsum.photos/400/300?random=3'],
    });

    // Create Electronics Products
    const smartphone = await Product.create({
      name: 'Smartphone Pro',
      description: 'Latest smartphone with advanced features',
      productTypeId: electronicsType.id,
      images: ['https://picsum.photos/400/300?random=4'],
    });

    // Create Product Variants
    // Pizza variants
    await ProductVariant.create({
      productId: pizza.id,
      size: 'Small',
      price: 12.99,
      stock: 50,
      sku: 'PIZZA-MAR-S',
    });

    await ProductVariant.create({
      productId: pizza.id,
      size: 'Medium',
      price: 16.99,
      stock: 30,
      sku: 'PIZZA-MAR-M',
    });

    await ProductVariant.create({
      productId: pizza.id,
      size: 'Large',
      price: 20.99,
      stock: 20,
      sku: 'PIZZA-MAR-L',
    });

    // Burger variants
    await ProductVariant.create({
      productId: burger.id,
      size: 'Regular',
      price: 8.99,
      stock: 100,
      sku: 'BURGER-CLASSIC-R',
    });

    await ProductVariant.create({
      productId: burger.id,
      size: 'Large',
      price: 11.99,
      stock: 75,
      sku: 'BURGER-CLASSIC-L',
    });

    // T-shirt variants
    await ProductVariant.create({
      productId: tshirt.id,
      size: 'S',
      color: 'Red',
      price: 19.99,
      stock: 25,
      sku: 'TSHIRT-COT-S-RED',
    });

    await ProductVariant.create({
      productId: tshirt.id,
      size: 'M',
      color: 'Red',
      price: 19.99,
      stock: 30,
      sku: 'TSHIRT-COT-M-RED',
    });

    await ProductVariant.create({
      productId: tshirt.id,
      size: 'L',
      color: 'Blue',
      price: 19.99,
      stock: 20,
      sku: 'TSHIRT-COT-L-BLUE',
    });

    // Smartphone variants
    await ProductVariant.create({
      productId: smartphone.id,
      color: 'Black',
      price: 799.99,
      stock: 15,
      sku: 'PHONE-PRO-BLACK',
    });

    await ProductVariant.create({
      productId: smartphone.id,
      color: 'White',
      price: 799.99,
      stock: 10,
      sku: 'PHONE-PRO-WHITE',
    });

    // Create Add-ons for Food Items
    // Pizza add-ons
    await AddOn.create({
      productId: pizza.id,
      name: 'Extra Cheese',
      description: 'Additional mozzarella cheese',
      price: 2.50,
      isAvailable: true,
    });

    await AddOn.create({
      productId: pizza.id,
      name: 'Pepperoni',
      description: 'Classic pepperoni topping',
      price: 3.00,
      isAvailable: true,
    });

    await AddOn.create({
      productId: pizza.id,
      name: 'Mushrooms',
      description: 'Fresh mushroom topping',
      price: 2.00,
      isAvailable: true,
    });

    await AddOn.create({
      productId: pizza.id,
      name: 'Olives',
      description: 'Black olives',
      price: 1.50,
      isAvailable: true,
    });

    // Burger add-ons
    await AddOn.create({
      productId: burger.id,
      name: 'Extra Patty',
      description: 'Additional beef patty',
      price: 4.00,
      isAvailable: true,
    });

    await AddOn.create({
      productId: burger.id,
      name: 'Bacon',
      description: 'Crispy bacon strips',
      price: 2.50,
      isAvailable: true,
    });

    await AddOn.create({
      productId: burger.id,
      name: 'Cheese',
      description: 'American cheese slice',
      price: 1.50,
      isAvailable: true,
    });

    await AddOn.create({
      productId: burger.id,
      name: 'Avocado',
      description: 'Fresh avocado slices',
      price: 3.00,
      isAvailable: true,
    });

    console.log('✅ Initial data seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding initial data:', error);
    throw error;
  }
};

// Run seeder if this file is executed directly
if (require.main === module) {
  (async () => {
    try {
      await syncDatabase();
      await seedInitialData();
      process.exit(0);
    } catch (error) {
      console.error('Seeder failed:', error);
      process.exit(1);
    }
  })();
}
