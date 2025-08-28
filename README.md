# SmartLink Backend API

A robust REST API built with Node.js, Express, TypeScript, and MongoDB for customer management system.

## Features

- 🔒 **Security**: Helmet, CORS, Rate limiting
- 📊 **Database**: MongoDB with Mongoose ODM
- ✅ **Validation**: Express validator with custom rules
- 🚨 **Error Handling**: Comprehensive error middleware
- 📝 **Logging**: Morgan HTTP request logger
- 🔧 **TypeScript**: Full TypeScript support
- 🌱 **Seeding**: Initial data seeding

## API Endpoints

### Customers

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/customers` | Get all customers (with pagination) |
| GET | `/api/customers/:id` | Get customer by ID |
| POST | `/api/customers` | Create new customer |
| PUT | `/api/customers/:id` | Update customer |
| DELETE | `/api/customers/:id` | Delete customer |
| GET | `/api/customers/search?q=term` | Search customers |
| GET | `/api/customers/count` | Get customers count |

### System

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API welcome message |
| GET | `/health` | Health check |

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone and navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/smartlink
   FRONTEND_URL=http://localhost:3000
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX=100
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system or provide a cloud MongoDB URI.

5. **Build and run**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm run build
   npm start
   
   # Watch mode (rebuilds on changes)
   npm run watch
   ```

## API Usage Examples

### Create Customer
```bash
curl -X POST http://localhost:5000/api/customers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ABC Company",
    "emails": ["contact@abc.com"],
    "phoneNumbers": ["+1234567890"],
    "description": "Software company"
  }'
```

### Get All Customers
```bash
curl http://localhost:5000/api/customers?page=1&limit=10
```

### Search Customers
```bash
curl http://localhost:5000/api/customers/search?q=ABC
```

### Update Customer
```bash
curl -X PUT http://localhost:5000/api/customers/CUSTOMER_ID \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Updated description"
  }'
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    // Validation errors (if any)
  ]
}
```

## Database Schema

### Customer Model
```typescript
{
  _id: ObjectId,
  name: string (required, max: 100),
  emails: string[] (required, min: 1, validated),
  phoneNumbers: string[] (optional, validated),
  whatsappNumbers: string[] (optional),
  websiteUrls: string[] (optional, validated),
  companyLogo: string (optional, URL),
  description: string (optional, max: 500),
  facebookUrls: string[] (optional),
  instagramUrls: string[] (optional),
  youtubeUrls: string[] (optional),
  locationUrls: string[] (optional),
  createdAt: Date,
  updatedAt: Date
}
```

## Validation Rules

- **Name**: Required, 1-100 characters
- **Emails**: Required array, valid email format
- **Phone Numbers**: Optional, valid phone format
- **URLs**: Optional, valid URL format
- **Description**: Optional, max 500 characters

## Development

### Project Structure
```
backend/
├── src/
│   ├── config/         # Database configuration
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── types/          # TypeScript interfaces
│   └── index.ts        # Application entry point
├── dist/               # Compiled JavaScript
├── .env.example        # Environment template
├── package.json
├── tsconfig.json
└── README.md
```

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Database errors
- Authentication errors
- Rate limiting
- Not found errors
- Server errors

## Rate Limiting

- Window: 15 minutes (configurable)
- Max requests: 100 per IP (configurable)
- Configurable via environment variables

## CORS Configuration

- Supports frontend on `http://localhost:3000` by default
- Configurable via `FRONTEND_URL` environment variable
- Supports credentials and common HTTP methods
