import { Request, Response, NextFunction } from 'express';
import { CustomerService } from '../services/customer.service';
import { CustomerCreateDTO, CustomerUpdateDTO } from '../types/customer.types';

export class CustomerController {
  private customerService: CustomerService;

  constructor() {
    this.customerService = new CustomerService();
  }

  /**
   * Get all customers
   * GET /api/customers
   */
  getAllCustomers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const search = req.query.search as string;

      const result = await this.customerService.getAllCustomers(page, limit, search);

      res.status(200).json({
        success: true,
        message: 'Customers retrieved successfully',
        data: result
      });
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get customer by ID
   * GET /api/customers/:id
   */
  getCustomerById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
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
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Create new customer
   * POST /api/customers
   */
  createCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const customerData: CustomerCreateDTO = req.body;
      const customer = await this.customerService.createCustomer(customerData);

      res.status(201).json({
        success: true,
        message: 'Customer created successfully',
        data: customer
      });
    } catch (error: any) {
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

  /**
   * Update customer
   * PUT /api/customers/:id
   */
  updateCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Customer ID is required'
        });
        return;
      }
      const updateData: CustomerUpdateDTO = req.body;
      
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
    } catch (error: any) {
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

  /**
   * Delete customer
   * DELETE /api/customers/:id
   */
  deleteCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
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
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Search customers
   * GET /api/customers/search
   */
  searchCustomers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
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
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get customers count
   * GET /api/customers/count
   */
  getCustomersCount = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const count = await this.customerService.getCustomersCount();

      res.status(200).json({
        success: true,
        message: 'Customer count retrieved successfully',
        data: { count }
      });
    } catch (error: any) {
      next(error);
    }
  };
}
