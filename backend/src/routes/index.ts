import { Router } from 'express';
import productTypeRoutes from './productTypeRoutes';
import productRoutes from './productRoutes';
import productVariantRoutes from './productVariantRoutes';
import addOnRoutes from './addOnRoutes';

const router = Router();

router.use('/product-types', productTypeRoutes);
router.use('/products', productRoutes);
router.use('/variants', productVariantRoutes);
router.use('/add-ons', addOnRoutes);

export default router;
