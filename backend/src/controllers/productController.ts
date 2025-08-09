import { Request, Response } from 'express';
import Product from '../models/Product';
import ProductType from '../models/ProductType';
import ProductVariant from '../models/ProductVariant';
import AddOn from '../models/AddOn';

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, productTypeId, images } = req.body;
    
    if (!name || !productTypeId) {
      return res.status(400).json({ error: 'Name and productTypeId are required' });
    }

    // Verify product type exists
    const productType = await ProductType.findByPk(productTypeId);
    if (!productType) {
      return res.status(400).json({ error: 'Invalid product type ID' });
    }

    const product = await Product.create({
      name,
      description,
      productTypeId,
      images: images || [],
    });

    // Include product type in response
    const productWithType = await Product.findByPk(product.id, {
      include: [{ model: ProductType, as: 'productType' }],
    });

    res.status(201).json(productWithType);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await Product.findAll({
      include: [
        { model: ProductType, as: 'productType' },
        { model: ProductVariant, as: 'variants' },
        { model: AddOn, as: 'addOns', where: { isAvailable: true }, required: false },
      ],
      order: [['createdAt', 'ASC']],
    });

    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getProductsByType = async (req: Request, res: Response) => {
  try {
    const { typeId } = req.params;
    
    // Verify product type exists
    const productType = await ProductType.findByPk(typeId);
    if (!productType) {
      return res.status(404).json({ error: 'Product type not found' });
    }

    const products = await Product.findAll({
      where: { productTypeId: typeId },
      include: [
        { model: ProductType, as: 'productType' },
        { model: ProductVariant, as: 'variants' },
        { model: AddOn, as: 'addOns', where: { isAvailable: true }, required: false },
      ],
      order: [['createdAt', 'ASC']],
    });

    res.json(products);
  } catch (error) {
    console.error('Error fetching products by type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findByPk(id, {
      include: [
        { model: ProductType, as: 'productType' },
        { model: ProductVariant, as: 'variants' },
        { model: AddOn, as: 'addOns', where: { isAvailable: true }, required: false },
      ],
    });
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, productTypeId, images } = req.body;
    
    const product = await Product.findByPk(id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Verify product type exists if being updated
    if (productTypeId && productTypeId !== product.productTypeId) {
      const productType = await ProductType.findByPk(productTypeId);
      if (!productType) {
        return res.status(400).json({ error: 'Invalid product type ID' });
      }
    }

    await product.update({
      name: name || product.name,
      description: description !== undefined ? description : product.description,
      productTypeId: productTypeId || product.productTypeId,
      images: images !== undefined ? images : product.images,
    });

    // Return updated product with associations
    const updatedProduct = await Product.findByPk(product.id, {
      include: [
        { model: ProductType, as: 'productType' },
        { model: ProductVariant, as: 'variants' },
        { model: AddOn, as: 'addOns', where: { isAvailable: true }, required: false },
      ],
    });

    res.json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findByPk(id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    await product.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
