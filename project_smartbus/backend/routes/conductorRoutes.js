import { Router } from 'express';
import {
  getConductorAssignedBus,
  issueConductorTicket,
  updatePassengerEntryExit,
} from '../controllers/operationsController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authenticate, authorizeRoles('conductor', 'admin'));
router.get('/assigned-bus', getConductorAssignedBus);
router.post('/tickets', issueConductorTicket);
router.post('/passenger-movement', updatePassengerEntryExit);

export default router;
