import { Request, Response, NextFunction } from 'express';
export declare class CustomerController {
    private customerService;
    constructor();
    getAllCustomers: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getCustomerById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    createCustomer: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    updateCustomer: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    deleteCustomer: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    searchCustomers: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getCustomersCount: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=customer.controller.d.ts.map