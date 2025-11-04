# Product API - AWS Serverless Solution

A complete AWS serverless solution for a Product API that exposes RESTful endpoints for accessing product specifications stored in DynamoDB with flexible JSON schema support.

## 🏗️ Architecture

![Architecture Diagram](generated-diagrams/product-api-architecture.png)

### Components
- **DynamoDB**: NoSQL database for product storage with flexible JSON schema
- **Lambda Functions**: Serverless compute for API logic
- **API Gateway**: RESTful API endpoints with CORS support
- **IAM**: Secure access control and permissions

## 🚀 API Endpoints

**Base URL**: `https://2amxgd861m.execute-api.us-east-1.amazonaws.com/prod`

### Get All Products
```http
GET /products
```

**Response:**
```json
{
  "success": true,
  "data": [...],
  "count": 10
}
```

### Get Product by ID
```http
GET /products/{id}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "prod-001",
    "name": "iPhone 15 Pro",
    "category": "Electronics",
    "brand": "Apple",
    "price": 999.99,
    "description": "Latest iPhone with advanced features",
    "specifications": {
      "storage": "256GB",
      "color": "Natural Titanium",
      "display": "6.1-inch Super Retina XDR"
    }
  }
}
```

## 📊 Sample Data

The API includes 10 sample products across 4 categories:
- **Electronics**: iPhone, MacBook, Samsung TV
- **Clothing**: Nike Sneakers, Levi's Jeans, Adidas Hoodie
- **Home & Garden**: Coffee Maker, Garden Hose, Dining Table
- **Books**: Programming Book

## 🛠️ Infrastructure

### DynamoDB Table
- **Name**: `ProductsTable110420251236`
- **Partition Key**: `id` (String)
- **Billing**: Provisioned with auto-scaling (1-10 capacity units)

### Lambda Functions
- **Runtime**: Node.js 22.x with AWS SDK v3
- **Functions**:
  - `getProducts110420251236`: Retrieves all products
  - `getProductById110420251236`: Retrieves product by ID
  - `seedData110420251236`: Populates sample data

### API Gateway
- **Type**: REST API
- **CORS**: Enabled for cross-origin requests
- **Stage**: `prod`

## 🧪 Testing

Run the included test script:
```bash
chmod +x test-api.sh
./test-api.sh
```

### Manual Testing
```bash
# Get all products
curl "https://2amxgd861m.execute-api.us-east-1.amazonaws.com/prod/products"

# Get specific product
curl "https://2amxgd861m.execute-api.us-east-1.amazonaws.com/prod/products/prod-001"

# Test error handling
curl "https://2amxgd861m.execute-api.us-east-1.amazonaws.com/prod/products/invalid-id"
```

## 📁 Project Structure

```
product-api-110420251236/
├── README.md                           # This file
├── PROJECT_SUMMARY.md                  # Detailed project summary
├── cdk/                               # AWS CDK infrastructure code
│   ├── lib/cdk-stack.ts              # CDK stack definition
│   ├── bin/cdk.ts                    # CDK app entry point
│   ├── package.json                  # CDK dependencies
│   └── test/                         # CDK tests
├── lambda/                           # Lambda function code
│   ├── getProducts.js                # Get all products function
│   ├── getProductById.js             # Get product by ID function
│   ├── seedData.js                   # Data seeding function
│   └── package.json                  # Lambda dependencies
├── generated-diagrams/               # Architecture diagrams
│   └── product-api-architecture.png  # System architecture
├── specs/                           # Project specifications
│   ├── requirements.md              # Functional requirements
│   ├── design.md                    # Technical design
│   └── tasks.md                     # Implementation tasks
├── pricing/                         # Cost analysis
├── qr-code/                        # QR code for repository access
└── test-api.sh                     # API testing script
```

## 🔧 Development

### Prerequisites
- Node.js 18+ 
- AWS CLI configured
- AWS CDK CLI (optional)

### Local Development
1. Clone the repository
2. Install dependencies:
   ```bash
   cd lambda && npm install
   cd ../cdk && npm install
   ```
3. Deploy using CDK:
   ```bash
   cd cdk
   cdk deploy
   ```

### Environment Variables
Lambda functions use these environment variables:
- `PRODUCTS_TABLE_NAME`: DynamoDB table name
- `AWS_REGION`: AWS region (us-east-1)

## 🔒 Security

- **IAM Roles**: Least privilege access for Lambda functions
- **CORS**: Configured for secure cross-origin requests
- **API Gateway**: Built-in throttling and monitoring
- **DynamoDB**: Encryption at rest enabled

## 📈 Monitoring

The solution includes:
- CloudWatch Logs for Lambda functions
- API Gateway access logs
- DynamoDB metrics
- X-Ray tracing (can be enabled)

## 💰 Cost Optimization

- **Serverless**: Pay-per-use pricing model
- **DynamoDB**: Provisioned capacity with auto-scaling
- **Lambda**: Optimized memory allocation
- **API Gateway**: Efficient request handling

## 🚀 Deployment Status

✅ **FULLY DEPLOYED AND OPERATIONAL**

All components are successfully deployed and tested:
- DynamoDB table active with sample data
- Lambda functions operational  
- API Gateway endpoints responding correctly
- End-to-end workflow validated

## 📞 Support

For questions or issues, please refer to:
- [Project Specifications](specs/)
- [API Testing Script](test-api.sh)
- [Architecture Diagrams](generated-diagrams/)

## 📄 License

This project is part of the Echo Architect system for AWS infrastructure automation.
