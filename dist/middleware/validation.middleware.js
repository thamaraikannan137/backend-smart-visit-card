"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchValidation = exports.paginationValidation = exports.customerIdValidation = exports.updateCustomerValidation = exports.createCustomerValidation = exports.validateRequest = void 0;
const express_validator_1 = require("express-validator");
const validateRequest = (req, res, next) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array()
        });
        return;
    }
    next();
};
exports.validateRequest = validateRequest;
exports.createCustomerValidation = [
    (0, express_validator_1.body)('name')
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Name is required and must be between 1-100 characters'),
    (0, express_validator_1.body)('emails')
        .isArray({ min: 1 })
        .withMessage('At least one email is required')
        .custom((emails) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emails.every(email => emailRegex.test(email));
    })
        .withMessage('All emails must be valid'),
    (0, express_validator_1.body)('phoneNumbers')
        .optional()
        .isArray()
        .withMessage('Phone numbers must be an array')
        .custom((phones) => {
        if (!phones || phones.length === 0)
            return true;
        const phoneRegex = /^[+]?[1-9][\d\s\-()]{7,15}$/;
        return phones.every(phone => phoneRegex.test(phone.replace(/\s|-|\(|\)/g, '')));
    })
        .withMessage('All phone numbers must be valid'),
    (0, express_validator_1.body)('whatsappNumbers')
        .optional()
        .isArray()
        .withMessage('WhatsApp numbers must be an array'),
    (0, express_validator_1.body)('websiteUrls')
        .optional()
        .isArray()
        .withMessage('Website URLs must be an array')
        .custom((urls) => {
        if (!urls || urls.length === 0)
            return true;
        const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
        return urls.every(url => urlRegex.test(url));
    })
        .withMessage('All website URLs must be valid'),
    (0, express_validator_1.body)('companyLogo')
        .optional()
        .isURL()
        .withMessage('Company logo must be a valid URL'),
    (0, express_validator_1.body)('description')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Description cannot be more than 500 characters'),
    (0, express_validator_1.body)('facebookUrls')
        .optional()
        .isArray()
        .withMessage('Facebook URLs must be an array'),
    (0, express_validator_1.body)('instagramUrls')
        .optional()
        .isArray()
        .withMessage('Instagram URLs must be an array'),
    (0, express_validator_1.body)('youtubeUrls')
        .optional()
        .isArray()
        .withMessage('YouTube URLs must be an array'),
    (0, express_validator_1.body)('locationUrls')
        .optional()
        .isArray()
        .withMessage('Location URLs must be an array'),
    exports.validateRequest
];
exports.updateCustomerValidation = [
    (0, express_validator_1.body)('name')
        .optional()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Name must be between 1-100 characters'),
    (0, express_validator_1.body)('emails')
        .optional()
        .isArray({ min: 1 })
        .withMessage('At least one email is required')
        .custom((emails) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emails.every(email => emailRegex.test(email));
    })
        .withMessage('All emails must be valid'),
    (0, express_validator_1.body)('phoneNumbers')
        .optional()
        .isArray()
        .withMessage('Phone numbers must be an array'),
    (0, express_validator_1.body)('whatsappNumbers')
        .optional()
        .isArray()
        .withMessage('WhatsApp numbers must be an array'),
    (0, express_validator_1.body)('websiteUrls')
        .optional()
        .isArray()
        .withMessage('Website URLs must be an array'),
    (0, express_validator_1.body)('companyLogo')
        .optional()
        .isURL()
        .withMessage('Company logo must be a valid URL'),
    (0, express_validator_1.body)('description')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Description cannot be more than 500 characters'),
    exports.validateRequest
];
exports.customerIdValidation = [
    (0, express_validator_1.param)('id')
        .isMongoId()
        .withMessage('Invalid customer ID'),
    exports.validateRequest
];
exports.paginationValidation = [
    (0, express_validator_1.query)('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),
    (0, express_validator_1.query)('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),
    exports.validateRequest
];
exports.searchValidation = [
    (0, express_validator_1.query)('q')
        .isLength({ min: 1 })
        .withMessage('Search query is required'),
    exports.validateRequest
];
//# sourceMappingURL=validation.middleware.js.map