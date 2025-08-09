import { Request, Response } from 'express';
import ProductVariant from '../models/ProductVariant';
import Product from '../models/Product';

export const createProductVariant = async (req: Request, res: Response) => {
  try {
    const { productId, size, color, price, stock, sku } = req.body;
    
    if (!productId || !price || !sku) {
      return res.status(400).json({ error: 'ProductId, price, and sku are required' });
    }

    // Verify product exists
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(400).json({ error: 'Invalid product ID' });
    }

    const variant = await ProductVariant.create({
      productId,
      size,
      color,
      price,
      stock: stock || 0,
      sku,
    });

    res.status(201).json(variant);
  } catch (error: any) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'SKU must be unique' });
    }
    console.error('Error creating product variant:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getVariantsByProduct = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    
    // Verify product exists
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const variants = await ProductVariant.findAll({
      where: { productId },
      order: [['createdAt', 'ASC']],
    });

    res.json(variants);
  } catch (error) {
    console.error('Error fetching product variants:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getVariantById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const variant = await ProductVariant.findByPk(id, {
      include: [{ model: Product, as: 'product' }],
    });
    
    if (!variant) {
      return res.status(404).json({ error: 'Product variant not found' });
    }

    res.json(variant);
  } catch (error) {
    console.error('Error fetching product variant:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateProductVariant = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { size, color, price, stock, sku } = req.body;
    
    const variant = await ProductVariant.findByPk(id);
    
    if (!variant) {
      return res.status(404).json({ error: 'Product variant not found' });
    }

    await variant.update({
      size: size !== undefined ? size : variant.size,
      color: color !== undefined ? color : variant.color,
      price: price !== undefined ? price : variant.price,
      stock: stock !== undefined ? stock : variant.stock,
      sku: sku || variant.sku,
    });

    res.json(variant);
  } catch (error: any) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'SKU must be unique' });
    }
    console.error('Error updating product variant:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteProductVariant = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const variant = await ProductVariant.findByPk(id);
    
    if (!variant) {
      return res.status(404).json({ error: 'Product variant not found' });
    }

    await variant.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product variant:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
