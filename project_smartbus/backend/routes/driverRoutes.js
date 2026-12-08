import { Router } from 'express';
import {
  getDriverAssignedBus,
  updateDriverTripStatus,
  reportDriverIssue,
} from '../controllers/operationsController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authenticate, authorizeRoles('driver', 'admin'));
router.get('/assigned-bus', getDriverAssignedBus);
router.patch('/trip-status', updateDriverTripStatus);
router.post('/report-issue', reportDriverIssue);

export default router;
