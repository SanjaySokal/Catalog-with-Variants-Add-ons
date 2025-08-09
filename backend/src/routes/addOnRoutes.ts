import { Router } from 'express';
import {
  createAddOn,
  getAddOnsByProduct,
  getAllAddOns,
  getAddOnById,
  updateAddOn,
  deleteAddOn,
} from '../controllers/addOnController';

const router = Router();

router.post('/', createAddOn);
router.get('/', getAllAddOns);
router.get('/product/:productId', getAddOnsByProduct);
router.get('/:id', getAddOnById);
router.put('/:id', updateAddOn);
router.delete('/:id', deleteAddOn);

export default router;
