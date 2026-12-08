import { Router } from 'express';
import {
  getAdminOverview,
  adminUpdateUser,
  adminCreateAlert,
  adminResolveAlert,
  adminVerifySensorFlag,
} from '../controllers/operationsController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authenticate, authorizeRoles('admin'));
router.get('/overview', getAdminOverview);
router.patch('/users/:id', adminUpdateUser);
router.post('/alerts', adminCreateAlert);
router.patch('/alerts/:id/resolve', adminResolveAlert);
router.patch('/sensor-verify/:busId', adminVerifySensorFlag);

export default router;
