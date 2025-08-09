import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import Product from './Product';

interface AddOnAttributes {
  id: number;
  productId: number;
  name: string;
  description?: string;
  price: number;
  isAvailable: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AddOnCreationAttributes extends Optional<AddOnAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class AddOn extends Model<AddOnAttributes, AddOnCreationAttributes> implements AddOnAttributes {
  public id!: number;
  public productId!: number;
  public name!: string;
  public description?: string;
  public price!: number;
  public isAvailable!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

AddOn.init(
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
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    isAvailable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    modelName: 'AddOn',
    tableName: 'add_ons',
    timestamps: true,
  }
);

// Associations
AddOn.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
Product.hasMany(AddOn, { foreignKey: 'productId', as: 'addOns' });

export default AddOn;
