import { Router } from 'express';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import { getAllBookings } from '../controllers/adminController.js';

const router = Router();

router.use(verifyToken, isAdmin);

router.get('/bookings', getAllBookings);

export default router;
