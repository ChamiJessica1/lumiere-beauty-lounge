import { Router } from 'express';
import { body, param } from 'express-validator';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { getAllBookings, updateBookingStatus } from '../controllers/adminController.js';

const router = Router();

router.use(verifyToken, isAdmin);

router.get('/bookings', getAllBookings);

router.put(
  '/bookings/:id',
  [
    param('id').isInt().withMessage('Invalid booking id'),
    body('status')
      .isIn(['pending', 'confirmed', 'cancelled', 'completed'])
      .withMessage('status must be pending, confirmed, cancelled, or completed'),
  ],
  validate,
  updateBookingStatus
);

export default router;
