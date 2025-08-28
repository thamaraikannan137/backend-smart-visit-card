import mongoose from 'mongoose';
import { ICustomer } from '../types/customer.types';
export declare const Customer: mongoose.Model<ICustomer, {}, {}, {}, mongoose.Document<unknown, {}, ICustomer, {}, {}> & ICustomer & Required<{
    _id: string;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Customer.model.d.ts.map