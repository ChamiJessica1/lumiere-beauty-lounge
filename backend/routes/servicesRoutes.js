import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from '../controllers/servicesController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const serviceBodyRules = [
  body('name').trim().notEmpty().withMessage('name is required'),
  body('category')
    .isIn(['face', 'nails', 'body', 'hair'])
    .withMessage('category must be one of face, nails, body, hair'),
  body('description').trim().notEmpty().withMessage('description is required'),
  body('duration').isInt({ min: 1 }).withMessage('duration must be a positive number of minutes'),
  body('price').isFloat({ min: 0 }).withMessage('price must be a positive number'),
  body('image').optional({ values: 'falsy' }).isURL().withMessage('image must be a valid URL'),
];

router.get('/', getAllServices);
router.get('/:id', getServiceById);

router.post(
  '/',
  verifyToken,
  isAdmin,
  [
    body('id')
      .trim()
      .matches(/^[a-z0-9-]+$/)
      .withMessage('id must be a lowercase kebab-case slug (letters, numbers, hyphens)'),
    ...serviceBodyRules,
  ],
  validate,
  createService
);

router.put('/:id', verifyToken, isAdmin, serviceBodyRules, validate, updateService);

router.delete('/:id', verifyToken, isAdmin, deleteService);

export default router;
