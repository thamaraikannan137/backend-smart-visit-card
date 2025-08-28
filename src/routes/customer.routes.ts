import { Router } from 'express';
import { CustomerController } from '../controllers/customer.controller';
import {
  createCustomerValidation,
  updateCustomerValidation,
  customerIdValidation,
  paginationValidation,
  searchValidation
} from '../middleware/validation.middleware';

const router = Router();
const customerController = new CustomerController();

// GET /api/customers/count - Get customers count (before /:id route)
router.get('/count', customerController.getCustomersCount);

// GET /api/customers/search - Search customers (before /:id route)
router.get('/search', searchValidation, customerController.searchCustomers);

// GET /api/customers - Get all customers with pagination
router.get('/', paginationValidation, customerController.getAllCustomers);

// GET /api/customers/:id - Get customer by ID
router.get('/:id', customerIdValidation, customerController.getCustomerById);

// POST /api/customers - Create new customer
router.post('/', createCustomerValidation, customerController.createCustomer);

// PUT /api/customers/:id - Update customer
router.put('/:id', customerIdValidation, updateCustomerValidation, customerController.updateCustomer);

// DELETE /api/customers/:id - Delete customer
router.delete('/:id', customerIdValidation, customerController.deleteCustomer);

export default router;
