import sequelize from '../config/database';
import ProductType from './ProductType';
import Product from './Product';
import ProductVariant from './ProductVariant';
import AddOn from './AddOn';

// Initialize all models
const models = {
  ProductType,
  Product,
  ProductVariant,
  AddOn,
};

// Sync database
export const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    
    await sequelize.sync({ force: false });
    console.log('Database synchronized successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    throw error;
  }
};

export { sequelize };
export default models;
