"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const customer_controller_1 = require("../controllers/customer.controller");
const validation_middleware_1 = require("../middleware/validation.middleware");
const router = (0, express_1.Router)();
const customerController = new customer_controller_1.CustomerController();
router.get('/count', customerController.getCustomersCount);
router.get('/search', validation_middleware_1.searchValidation, customerController.searchCustomers);
router.get('/', validation_middleware_1.paginationValidation, customerController.getAllCustomers);
router.get('/:id', validation_middleware_1.customerIdValidation, customerController.getCustomerById);
router.post('/', validation_middleware_1.createCustomerValidation, customerController.createCustomer);
router.put('/:id', validation_middleware_1.customerIdValidation, validation_middleware_1.updateCustomerValidation, customerController.updateCustomer);
router.delete('/:id', validation_middleware_1.customerIdValidation, customerController.deleteCustomer);
exports.default = router;
//# sourceMappingURL=customer.routes.js.map