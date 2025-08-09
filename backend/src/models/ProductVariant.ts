import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import Product from './Product';

interface ProductVariantAttributes {
  id: number;
  productId: number;
  size?: string;
  color?: string;
  price: number;
  stock: number;
  sku: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProductVariantCreationAttributes extends Optional<ProductVariantAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class ProductVariant extends Model<ProductVariantAttributes, ProductVariantCreationAttributes> implements ProductVariantAttributes {
  public id!: number;
  public productId!: number;
  public size?: string;
  public color?: string;
  public price!: number;
  public stock!: number;
  public sku!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ProductVariant.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Product,
        key: 'id',
      },
    },
    size: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    color: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    sku: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: 'ProductVariant',
    tableName: 'product_variants',
    timestamps: true,
  }
);

// Associations
ProductVariant.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
Product.hasMany(ProductVariant, { foreignKey: 'productId', as: 'variants' });

export default ProductVariant;
