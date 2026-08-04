import { Router } from 'express';
import { body, param } from 'express-validator';
import { verifyToken } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createBooking,
  getMyBookings,
  updateBooking,
  deleteBooking,
} from '../controllers/bookingsController.js';

const router = Router();

router.use(verifyToken);

router.post(
  '/',
  [
    body('service_id').trim().notEmpty().withMessage('service_id is required'),
    body('booking_date').isISO8601().withMessage('booking_date must be a valid date (YYYY-MM-DD)'),
    body('booking_time').trim().notEmpty().withMessage('booking_time is required'),
  ],
  validate,
  createBooking
);

router.get('/', getMyBookings);

router.put(
  '/:id',
  [
    param('id').isInt().withMessage('Invalid booking id'),
    body('booking_date').optional().isISO8601().withMessage('booking_date must be a valid date (YYYY-MM-DD)'),
    body('booking_time').optional().trim().notEmpty().withMessage('booking_time cannot be empty'),
    body('status').optional().isIn(['cancelled']).withMessage('status can only be set to "cancelled" here'),
  ],
  validate,
  updateBooking
);

router.delete(
  '/:id',
  [param('id').isInt().withMessage('Invalid booking id')],
  validate,
  deleteBooking
);

export default router;
