"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerService = void 0;
const Customer_model_1 = require("../models/Customer.model");
class CustomerService {
    async getAllCustomers(page = 1, limit = 10, search) {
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
                Customer_model_1.Customer.find(query)
                    .sort({ createdAt: -1 })
                    .skip(skip)
                    .limit(limit)
                    .lean(),
                Customer_model_1.Customer.countDocuments(query)
            ]);
            const pages = Math.ceil(total / limit);
            return {
                customers: customers.map(this.transformCustomer),
                total,
                page,
                pages
            };
        }
        catch (error) {
            throw new Error(`Failed to fetch customers: ${error}`);
        }
    }
    async getCustomerById(id) {
        try {
            const customer = await Customer_model_1.Customer.findById(id).lean();
            return customer ? this.transformCustomer(customer) : null;
        }
        catch (error) {
            throw new Error(`Failed to fetch customer: ${error}`);
        }
    }
    async createCustomer(customerData) {
        try {
            const existingCustomer = await Customer_model_1.Customer.findOne({
                emails: { $in: customerData.emails }
            });
            if (existingCustomer) {
                throw new Error('Customer with this email already exists');
            }
            const customer = new Customer_model_1.Customer(customerData);
            const savedCustomer = await customer.save();
            return this.transformCustomer(savedCustomer.toObject());
        }
        catch (error) {
            if (error.code === 11000) {
                throw new Error('Customer with this email already exists');
            }
            throw new Error(`Failed to create customer: ${error.message}`);
        }
    }
    async updateCustomer(id, updateData) {
        try {
            if (updateData.emails) {
                const existingCustomer = await Customer_model_1.Customer.findOne({
                    _id: { $ne: id },
                    emails: { $in: updateData.emails }
                });
                if (existingCustomer) {
                    throw new Error('Another customer with this email already exists');
                }
            }
            const customer = await Customer_model_1.Customer.findByIdAndUpdate(id, { $set: updateData }, { new: true, runValidators: true }).lean();
            return customer ? this.transformCustomer(customer) : null;
        }
        catch (error) {
            throw new Error(`Failed to update customer: ${error.message}`);
        }
    }
    async deleteCustomer(id) {
        try {
            const result = await Customer_model_1.Customer.findByIdAndDelete(id);
            return !!result;
        }
        catch (error) {
            throw new Error(`Failed to delete customer: ${error}`);
        }
    }
    async searchCustomers(searchTerm) {
        try {
            const customers = await Customer_model_1.Customer.find({
                $or: [
                    { name: { $regex: searchTerm, $options: 'i' } },
                    { description: { $regex: searchTerm, $options: 'i' } },
                    { emails: { $regex: searchTerm, $options: 'i' } },
                    { phoneNumbers: { $regex: searchTerm, $options: 'i' } }
                ]
            }).sort({ createdAt: -1 }).lean();
            return customers.map(this.transformCustomer);
        }
        catch (error) {
            throw new Error(`Failed to search customers: ${error}`);
        }
    }
    async getCustomersCount() {
        try {
            return await Customer_model_1.Customer.countDocuments();
        }
        catch (error) {
            throw new Error(`Failed to get customers count: ${error}`);
        }
    }
    transformCustomer(customer) {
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
    async seedInitialData() {
        try {
            const count = await Customer_model_1.Customer.countDocuments();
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
        }
        catch (error) {
            console.error('Failed to seed initial data:', error);
        }
    }
}
exports.CustomerService = CustomerService;
//# sourceMappingURL=customer.service.js.map