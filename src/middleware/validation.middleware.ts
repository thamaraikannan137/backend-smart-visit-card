import { Request, Response, NextFunction } from 'express';
import { body, param, query, validationResult } from 'express-validator';

// Validation result checker
export const validateRequest = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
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

// Customer validation rules
export const createCustomerValidation = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Name is required and must be between 1-100 characters'),
  
  body('emails')
    .isArray({ min: 1 })
    .withMessage('At least one email is required')
    .custom((emails: string[]) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emails.every(email => emailRegex.test(email));
    })
    .withMessage('All emails must be valid'),

  body('phoneNumbers')
    .optional()
    .isArray()
    .withMessage('Phone numbers must be an array')
    .custom((phones: string[]) => {
      if (!phones || phones.length === 0) return true;
      const phoneRegex = /^[+]?[1-9][\d\s\-()]{7,15}$/;
      return phones.every(phone => phoneRegex.test(phone.replace(/\s|-|\(|\)/g, '')));
    })
    .withMessage('All phone numbers must be valid'),

  body('whatsappNumbers')
    .optional()
    .isArray()
    .withMessage('WhatsApp numbers must be an array'),

  body('websiteUrls')
    .optional()
    .isArray()
    .withMessage('Website URLs must be an array')
    .custom((urls: string[]) => {
      if (!urls || urls.length === 0) return true;
      const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
      return urls.every(url => urlRegex.test(url));
    })
    .withMessage('All website URLs must be valid'),

  body('companyLogo')
    .optional()
    .isURL()
    .withMessage('Company logo must be a valid URL'),

  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description cannot be more than 500 characters'),

  body('facebookUrls')
    .optional()
    .isArray()
    .withMessage('Facebook URLs must be an array'),

  body('instagramUrls')
    .optional()
    .isArray()
    .withMessage('Instagram URLs must be an array'),

  body('youtubeUrls')
    .optional()
    .isArray()
    .withMessage('YouTube URLs must be an array'),

  body('locationUrls')
    .optional()
    .isArray()
    .withMessage('Location URLs must be an array'),

  validateRequest
];

export const updateCustomerValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Name must be between 1-100 characters'),
  
  body('emails')
    .optional()
    .isArray({ min: 1 })
    .withMessage('At least one email is required')
    .custom((emails: string[]) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emails.every(email => emailRegex.test(email));
    })
    .withMessage('All emails must be valid'),

  body('phoneNumbers')
    .optional()
    .isArray()
    .withMessage('Phone numbers must be an array'),

  body('whatsappNumbers')
    .optional()
    .isArray()
    .withMessage('WhatsApp numbers must be an array'),

  body('websiteUrls')
    .optional()
    .isArray()
    .withMessage('Website URLs must be an array'),

  body('companyLogo')
    .optional()
    .isURL()
    .withMessage('Company logo must be a valid URL'),

  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description cannot be more than 500 characters'),

  validateRequest
];

export const customerIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid customer ID'),
  validateRequest
];

export const paginationValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  validateRequest
];

export const searchValidation = [
  query('q')
    .isLength({ min: 1 })
    .withMessage('Search query is required'),
  validateRequest
];
