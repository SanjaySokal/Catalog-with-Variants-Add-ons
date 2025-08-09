import { Request, Response } from 'express';
import AddOn from '../models/AddOn';
import Product from '../models/Product';
import ProductType from '../models/ProductType';

export const createAddOn = async (req: Request, res: Response) => {
  try {
    const { productId, name, description, price, isAvailable } = req.body;
    
    if (!productId || !name || price === undefined) {
      return res.status(400).json({ error: 'ProductId, name, and price are required' });
    }

    // Verify product exists and is a food item
    const product = await Product.findByPk(productId, {
      include: [{ model: ProductType, as: 'productType' }],
    });
    
    if (!product) {
      return res.status(400).json({ error: 'Invalid product ID' });
    }

    // Check if the product type is Food (case-insensitive)
    const productType = product.get('productType') as ProductType;
    if (productType.name.toLowerCase() !== 'food') {
      return res.status(400).json({ error: 'Add-ons can only be created for food items' });
    }

    const addOn = await AddOn.create({
      productId,
      name,
      description,
      price,
      isAvailable: isAvailable !== undefined ? isAvailable : true,
    });

    res.status(201).json(addOn);
  } catch (error) {
    console.error('Error creating add-on:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAddOnsByProduct = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    
    // Verify product exists
    const product = await Product.findByPk(productId, {
      include: [{ model: ProductType, as: 'productType' }],
    });
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if the product type is Food
    const productType = product.get('productType') as ProductType;
    if (productType.name.toLowerCase() !== 'food') {
      return res.status(400).json({ error: 'Add-ons are only available for food items' });
    }

    const addOns = await AddOn.findAll({
      where: { productId, isAvailable: true },
      order: [['createdAt', 'ASC']],
    });

    res.json(addOns);
  } catch (error) {
    console.error('Error fetching add-ons:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAllAddOns = async (req: Request, res: Response) => {
  try {
    const addOns = await AddOn.findAll({
      include: [
        {
          model: Product,
          as: 'product',
          include: [{ model: ProductType, as: 'productType' }],
        },
      ],
      order: [['createdAt', 'ASC']],
    });

    res.json(addOns);
  } catch (error) {
    console.error('Error fetching all add-ons:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAddOnById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const addOn = await AddOn.findByPk(id, {
      include: [
        {
          model: Product,
          as: 'product',
          include: [{ model: ProductType, as: 'productType' }],
        },
      ],
    });
    
    if (!addOn) {
      return res.status(404).json({ error: 'Add-on not found' });
    }

    res.json(addOn);
  } catch (error) {
    console.error('Error fetching add-on:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateAddOn = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, price, isAvailable } = req.body;
    
    const addOn = await AddOn.findByPk(id);
    
    if (!addOn) {
      return res.status(404).json({ error: 'Add-on not found' });
    }

    await addOn.update({
      name: name || addOn.name,
      description: description !== undefined ? description : addOn.description,
      price: price !== undefined ? price : addOn.price,
      isAvailable: isAvailable !== undefined ? isAvailable : addOn.isAvailable,
    });

    res.json(addOn);
  } catch (error) {
    console.error('Error updating add-on:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteAddOn = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const addOn = await AddOn.findByPk(id);
    
    if (!addOn) {
      return res.status(404).json({ error: 'Add-on not found' });
    }

    await addOn.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting add-on:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};