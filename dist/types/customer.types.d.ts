import { Document } from 'mongoose';
export interface ICustomer extends Document {
    _id: string;
    name: string;
    emails: string[];
    phoneNumbers: string[];
    whatsappNumbers: string[];
    websiteUrls: string[];
    companyLogo: string;
    description: string;
    facebookUrls?: string[];
    instagramUrls?: string[];
    youtubeUrls?: string[];
    locationUrls?: string[];
    createdAt: Date;
    updatedAt: Date;
}
export interface CustomerCreateDTO {
    name: string;
    emails: string[];
    phoneNumbers: string[];
    whatsappNumbers: string[];
    websiteUrls: string[];
    companyLogo: string;
    description: string;
    facebookUrls?: string[];
    instagramUrls?: string[];
    youtubeUrls?: string[];
    locationUrls?: string[];
}
export interface CustomerUpdateDTO extends Partial<CustomerCreateDTO> {
}
export interface CustomerResponse {
    id: string;
    name: string;
    emails: string[];
    phoneNumbers: string[];
    whatsappNumbers: string[];
    websiteUrls: string[];
    companyLogo: string;
    description: string;
    facebookUrls?: string[];
    instagramUrls?: string[];
    youtubeUrls?: string[];
    locationUrls?: string[];
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=customer.types.d.ts.map