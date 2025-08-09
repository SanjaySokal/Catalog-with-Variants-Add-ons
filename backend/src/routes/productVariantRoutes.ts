import { Router } from 'express';
import {
  createProductVariant,
  getVariantsByProduct,
  getVariantById,
  updateProductVariant,
  deleteProductVariant,
} from '../controllers/productVariantController';

const router = Router();

router.post('/', createProductVariant);
router.get('/product/:productId', getVariantsByProduct);
router.get('/:id', getVariantById);
router.put('/:id', updateProductVariant);
router.delete('/:id', deleteProductVariant);

export default router;
