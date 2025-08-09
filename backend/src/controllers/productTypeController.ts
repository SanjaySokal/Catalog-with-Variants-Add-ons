import { Request, Response } from 'express';
import ProductType from '../models/ProductType';

export const createProductType = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const productType = await ProductType.create({
      name,
      description,
    });

    res.status(201).json(productType);
  } catch (error: any) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Product type name must be unique' });
    }
    console.error('Error creating product type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAllProductTypes = async (req: Request, res: Response) => {
  try {
    const productTypes = await ProductType.findAll({
      order: [['createdAt', 'ASC']],
    });

    res.json(productTypes);
  } catch (error) {
    console.error('Error fetching product types:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getProductTypeById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const productType = await ProductType.findByPk(id);
    
    if (!productType) {
      return res.status(404).json({ error: 'Product type not found' });
    }

    res.json(productType);
  } catch (error) {
    console.error('Error fetching product type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateProductType = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    const productType = await ProductType.findByPk(id);
    
    if (!productType) {
      return res.status(404).json({ error: 'Product type not found' });
    }

    await productType.update({
      name: name || productType.name,
      description: description !== undefined ? description : productType.description,
    });

    res.json(productType);
  } catch (error: any) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Product type name must be unique' });
    }
    console.error('Error updating product type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteProductType = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const productType = await ProductType.findByPk(id);
    
    if (!productType) {
      return res.status(404).json({ error: 'Product type not found' });
    }

    await productType.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
