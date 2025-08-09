import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface ProductTypeAttributes {
  id: number;
  name: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProductTypeCreationAttributes extends Optional<ProductTypeAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class ProductType extends Model<ProductTypeAttributes, ProductTypeCreationAttributes> implements ProductTypeAttributes {
  public id!: number;
  public name!: string;
  public description?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ProductType.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'ProductType',
    tableName: 'product_types',
    timestamps: true,
  }
);

export default ProductType;
