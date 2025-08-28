import mongoose, { Schema } from 'mongoose';
import { ICustomer } from '../types/customer.types';

const CustomerSchema = new Schema<ICustomer>({
  name: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  emails: {
    type: [String],
    required: [true, 'At least one email is required'],
    validate: {
      validator: function(emails: string[]) {
        return emails.length > 0 && emails.every(email => 
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        );
      },
      message: 'Please provide valid email addresses'
    }
  },
  phoneNumbers: {
    type: [String],
    default: [],
    validate: {
      validator: function(phones: string[]) {
        return phones.every(phone => 
          /^[+]?[1-9][\d\s\-()]{7,15}$/.test(phone.replace(/\s|-|\(|\)/g, ''))
        );
      },
      message: 'Please provide valid phone numbers'
    }
  },
  whatsappNumbers: {
    type: [String],
    default: [],
    validate: {
      validator: function(phones: string[]) {
        return phones.every(phone => 
          /^[+]?[1-9][\d\s\-()]{7,15}$/.test(phone.replace(/\s|-|\(|\)/g, ''))
        );
      },
      message: 'Please provide valid WhatsApp numbers'
    }
  },
  websiteUrls: {
    type: [String],
    default: [],
    validate: {
      validator: function(urls: string[]) {
        return urls.every(url => 
          /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(url)
        );
      },
      message: 'Please provide valid website URLs'
    }
  },
  companyLogo: {
    type: String,
    default: '',
    validate: {
      validator: function(url: string) {
        if (!url) return true; // Optional field
        return /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(url);
      },
      message: 'Please provide a valid logo URL'
    }
  },
  description: {
    type: String,
    default: '',
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  facebookUrls: {
    type: [String],
    default: []
  },
  instagramUrls: {
    type: [String],
    default: []
  },
  youtubeUrls: {
    type: [String],
    default: []
  },
  locationUrls: {
    type: [String],
    default: []
  }
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc: any, ret: any) {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

// Indexes for better query performance
CustomerSchema.index({ name: 'text', description: 'text' });
CustomerSchema.index({ emails: 1 });
CustomerSchema.index({ createdAt: -1 });

export const Customer = mongoose.model<ICustomer>('Customer', CustomerSchema);
