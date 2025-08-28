import { Customer } from '../models/Customer.model';
import { ICustomer, CustomerCreateDTO, CustomerUpdateDTO, CustomerResponse } from '../types/customer.types';

export class CustomerService {
  
  /**
   * Get all customers with optional pagination and search
   */
  async getAllCustomers(
    page: number = 1, 
    limit: number = 10, 
    search?: string
  ): Promise<{ customers: CustomerResponse[]; total: number; page: number; pages: number }> {
    try {
      const skip = (page - 1) * limit;
      let query = {};
      
      if (search) {
        query = {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { emails: { $regex: search, $options: 'i' } }
          ]
        };
      }

      const [customers, total] = await Promise.all([
        Customer.find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .lean(),
        Customer.countDocuments(query)
      ]);

      const pages = Math.ceil(total / limit);

      return {
        customers: customers.map(this.transformCustomer),
        total,
        page,
        pages
      };
    } catch (error) {
      throw new Error(`Failed to fetch customers: ${error}`);
    }
  }

  /**
   * Get customer by ID
   */
  async getCustomerById(id: string): Promise<CustomerResponse | null> {
    try {
      const customer = await Customer.findById(id).lean();
      return customer ? this.transformCustomer(customer) : null;
    } catch (error) {
      throw new Error(`Failed to fetch customer: ${error}`);
    }
  }

  /**
   * Create new customer
   */
  async createCustomer(customerData: CustomerCreateDTO): Promise<CustomerResponse> {
    try {
      // Check for duplicate emails
      const existingCustomer = await Customer.findOne({
        emails: { $in: customerData.emails }
      });

      if (existingCustomer) {
        throw new Error('Customer with this email already exists');
      }

      const customer = new Customer(customerData);
      const savedCustomer = await customer.save();
      
      return this.transformCustomer(savedCustomer.toObject());
    } catch (error: any) {
      if (error.code === 11000) {
        throw new Error('Customer with this email already exists');
      }
      throw new Error(`Failed to create customer: ${error.message}`);
    }
  }

  /**
   * Update customer by ID
   */
  async updateCustomer(id: string, updateData: CustomerUpdateDTO): Promise<CustomerResponse | null> {
    try {
      // If updating emails, check for duplicates
      if (updateData.emails) {
        const existingCustomer = await Customer.findOne({
          _id: { $ne: id },
          emails: { $in: updateData.emails }
        });

        if (existingCustomer) {
          throw new Error('Another customer with this email already exists');
        }
      }

      const customer = await Customer.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true }
      ).lean();

      return customer ? this.transformCustomer(customer) : null;
    } catch (error: any) {
      throw new Error(`Failed to update customer: ${error.message}`);
    }
  }

  /**
   * Delete customer by ID
   */
  async deleteCustomer(id: string): Promise<boolean> {
    try {
      const result = await Customer.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      throw new Error(`Failed to delete customer: ${error}`);
    }
  }

  /**
   * Search customers by various fields
   */
  async searchCustomers(searchTerm: string): Promise<CustomerResponse[]> {
    try {
      const customers = await Customer.find({
        $or: [
          { name: { $regex: searchTerm, $options: 'i' } },
          { description: { $regex: searchTerm, $options: 'i' } },
          { emails: { $regex: searchTerm, $options: 'i' } },
          { phoneNumbers: { $regex: searchTerm, $options: 'i' } }
        ]
      }).sort({ createdAt: -1 }).lean();

      return customers.map(this.transformCustomer);
    } catch (error) {
      throw new Error(`Failed to search customers: ${error}`);
    }
  }

  /**
   * Get customers count
   */
  async getCustomersCount(): Promise<number> {
    try {
      return await Customer.countDocuments();
    } catch (error) {
      throw new Error(`Failed to get customers count: ${error}`);
    }
  }

  /**
   * Transform MongoDB document to CustomerResponse
   */
  private transformCustomer(customer: any): CustomerResponse {
    return {
      id: customer._id.toString(),
      name: customer.name,
      emails: customer.emails,
      phoneNumbers: customer.phoneNumbers || [],
      whatsappNumbers: customer.whatsappNumbers || [],
      websiteUrls: customer.websiteUrls || [],
      companyLogo: customer.companyLogo || '',
      description: customer.description || '',
      facebookUrls: customer.facebookUrls || [],
      instagramUrls: customer.instagramUrls || [],
      youtubeUrls: customer.youtubeUrls || [],
      locationUrls: customer.locationUrls || [],
      createdAt: customer.createdAt,
      updatedAt: customer.updatedAt
    };
  }

  /**
   * Seed initial data
   */
  async seedInitialData(): Promise<void> {
    try {
      const count = await Customer.countDocuments();
      if (count === 0) {
        const initialCustomer = {
          name: "SriJothi Mobiles & Home Appliances",
          emails: ["contact@srijothi.com", "sales@srijothi.com"],
          phoneNumbers: ["+91 9876543210", "+91 8765432109"],
          whatsappNumbers: ["+91 9876543210"],
          websiteUrls: ["https://www.srijothi.com", "https://shop.srijothi.com"],
          companyLogo: "https://via.placeholder.com/100",
          description: "Leading electronics and home appliances retailer",
          facebookUrls: ["https://facebook.com/srijothi"],
          instagramUrls: ["https://instagram.com/srijothi_mobiles"],
          youtubeUrls: ["https://youtube.com/c/srijothi"],
          locationUrls: ["123 Main Street, Electronics Market, City - 600001"]
        };

        await this.createCustomer(initialCustomer);
        console.log('Initial customer data seeded successfully');
      }
    } catch (error) {
      console.error('Failed to seed initial data:', error);
    }
  }
}
