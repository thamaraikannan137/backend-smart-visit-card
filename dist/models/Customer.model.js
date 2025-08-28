"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const CustomerSchema = new mongoose_1.Schema({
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
            validator: function (emails) {
                return emails.length > 0 && emails.every(email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
            },
            message: 'Please provide valid email addresses'
        }
    },
    phoneNumbers: {
        type: [String],
        default: [],
        validate: {
            validator: function (phones) {
                return phones.every(phone => /^[+]?[1-9][\d\s\-()]{7,15}$/.test(phone.replace(/\s|-|\(|\)/g, '')));
            },
            message: 'Please provide valid phone numbers'
        }
    },
    whatsappNumbers: {
        type: [String],
        default: [],
        validate: {
            validator: function (phones) {
                return phones.every(phone => /^[+]?[1-9][\d\s\-()]{7,15}$/.test(phone.replace(/\s|-|\(|\)/g, '')));
            },
            message: 'Please provide valid WhatsApp numbers'
        }
    },
    websiteUrls: {
        type: [String],
        default: [],
        validate: {
            validator: function (urls) {
                return urls.every(url => /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(url));
            },
            message: 'Please provide valid website URLs'
        }
    },
    companyLogo: {
        type: String,
        default: '',
        validate: {
            validator: function (url) {
                if (!url)
                    return true;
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
        transform: function (doc, ret) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
            return ret;
        }
    }
});
CustomerSchema.index({ name: 'text', description: 'text' });
CustomerSchema.index({ emails: 1 });
CustomerSchema.index({ createdAt: -1 });
exports.Customer = mongoose_1.default.model('Customer', CustomerSchema);
//# sourceMappingURL=Customer.model.js.map