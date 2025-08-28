"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerController = void 0;
const customer_service_1 = require("../services/customer.service");
class CustomerController {
    constructor() {
        this.getAllCustomers = async (req, res, next) => {
            try {
                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 10;
                const search = req.query.search;
                const result = await this.customerService.getAllCustomers(page, limit, search);
                res.status(200).json({
                    success: true,
                    message: 'Customers retrieved successfully',
                    data: result
                });
            }
            catch (error) {
                next(error);
            }
        };
        this.getCustomerById = async (req, res, next) => {
            try {
                const { id } = req.params;
                if (!id) {
                    res.status(400).json({
                        success: false,
                        message: 'Customer ID is required'
                    });
                    return;
                }
                const customer = await this.customerService.getCustomerById(id);
                if (!customer) {
                    res.status(404).json({
                        success: false,
                        message: 'Customer not found'
                    });
                    return;
                }
                res.status(200).json({
                    success: true,
                    message: 'Customer retrieved successfully',
                    data: customer
                });
            }
            catch (error) {
                next(error);
            }
        };
        this.createCustomer = async (req, res, next) => {
            try {
                const customerData = req.body;
                const customer = await this.customerService.createCustomer(customerData);
                res.status(201).json({
                    success: true,
                    message: 'Customer created successfully',
                    data: customer
                });
            }
            catch (error) {
                if (error.message.includes('already exists')) {
                    res.status(409).json({
                        success: false,
                        message: error.message
                    });
                    return;
                }
                next(error);
            }
        };
        this.updateCustomer = async (req, res, next) => {
            try {
                const { id } = req.params;
                if (!id) {
                    res.status(400).json({
                        success: false,
                        message: 'Customer ID is required'
                    });
                    return;
                }
                const updateData = req.body;
                const customer = await this.customerService.updateCustomer(id, updateData);
                if (!customer) {
                    res.status(404).json({
                        success: false,
                        message: 'Customer not found'
                    });
                    return;
                }
                res.status(200).json({
                    success: true,
                    message: 'Customer updated successfully',
                    data: customer
                });
            }
            catch (error) {
                if (error.message.includes('already exists')) {
                    res.status(409).json({
                        success: false,
                        message: error.message
                    });
                    return;
                }
                next(error);
            }
        };
        this.deleteCustomer = async (req, res, next) => {
            try {
                const { id } = req.params;
                if (!id) {
                    res.status(400).json({
                        success: false,
                        message: 'Customer ID is required'
                    });
                    return;
                }
                const deleted = await this.customerService.deleteCustomer(id);
                if (!deleted) {
                    res.status(404).json({
                        success: false,
                        message: 'Customer not found'
                    });
                    return;
                }
                res.status(200).json({
                    success: true,
                    message: 'Customer deleted successfully'
                });
            }
            catch (error) {
                next(error);
            }
        };
        this.searchCustomers = async (req, res, next) => {
            try {
                const { q } = req.query;
                if (!q || typeof q !== 'string') {
                    res.status(400).json({
                        success: false,
                        message: 'Search query is required'
                    });
                    return;
                }
                const customers = await this.customerService.searchCustomers(q);
                res.status(200).json({
                    success: true,
                    message: 'Search completed successfully',
                    data: customers
                });
            }
            catch (error) {
                next(error);
            }
        };
        this.getCustomersCount = async (req, res, next) => {
            try {
                const count = await this.customerService.getCustomersCount();
                res.status(200).json({
                    success: true,
                    message: 'Customer count retrieved successfully',
                    data: { count }
                });
            }
            catch (error) {
                next(error);
            }
        };
        this.customerService = new customer_service_1.CustomerService();
    }
}
exports.CustomerController = CustomerController;
//# sourceMappingURL=customer.controller.js.map