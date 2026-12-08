import { Router } from 'express';
import {
  getBuses,
  getSingleBus,
  compareCorridor,
  getStops,
  getRoutes,
  getAlerts,
  createBus,
  updateBus,
  removeBus,
} from '../controllers/busController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getBuses);
router.get('/compare/corridor', compareCorridor);
router.get('/stops/all', getStops);
router.get('/routes/all', getRoutes);
router.get('/alerts/all', getAlerts);
router.get('/:id', getSingleBus);

router.post('/', authenticate, authorizeRoles('admin'), createBus);
router.patch('/:id', authenticate, authorizeRoles('admin'), updateBus);
router.delete('/:id', authenticate, authorizeRoles('admin'), removeBus);

export default router;
