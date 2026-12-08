import { Router } from 'express';
import {
  updateGpsSampleLocation,
  postApcDoorSensorEvent,
  updateTrafficCondition,
} from '../controllers/operationsController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/gps/update', authenticate, authorizeRoles('driver', 'admin'), updateGpsSampleLocation);
router.post('/sensors/door-event', authenticate, authorizeRoles('conductor', 'admin'), postApcDoorSensorEvent);
router.post('/traffic/update', authenticate, authorizeRoles('driver', 'admin'), updateTrafficCondition);

export default router;
