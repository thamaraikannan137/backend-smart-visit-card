import { CustomerCreateDTO, CustomerUpdateDTO, CustomerResponse } from '../types/customer.types';
export declare class CustomerService {
    getAllCustomers(page?: number, limit?: number, search?: string): Promise<{
        customers: CustomerResponse[];
        total: number;
        page: number;
        pages: number;
    }>;
    getCustomerById(id: string): Promise<CustomerResponse | null>;
    createCustomer(customerData: CustomerCreateDTO): Promise<CustomerResponse>;
    updateCustomer(id: string, updateData: CustomerUpdateDTO): Promise<CustomerResponse | null>;
    deleteCustomer(id: string): Promise<boolean>;
    searchCustomers(searchTerm: string): Promise<CustomerResponse[]>;
    getCustomersCount(): Promise<number>;
    private transformCustomer;
    seedInitialData(): Promise<void>;
}
//# sourceMappingURL=customer.service.d.ts.map