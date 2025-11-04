# Technical Design Document

## Architecture Overview

The Product API system follows a serverless architecture using AWS services. The system consists of API Gateway for REST endpoints, Lambda functions for business logic, and DynamoDB for data storage.

## System Components

### 1. API Gateway
- **Purpose**: Expose REST endpoints for product operations
- **Endpoints**:
  - `GET /products` - Retrieve all products
  - `GET /products/{id}` - Retrieve specific product by ID
- **Features**: Request validation, CORS support, throttling

### 2. Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handles retrieval of all products
  - `getProductById` - Handles retrieval of specific product
- **Environment Variables**: DynamoDB table name

### 3. DynamoDB Table
- **Table Name**: `ProductsTable`
- **Partition Key**: `id` (String)
- **Billing Mode**: On-demand
- **Schema**: Flexible JSON structure supporting:
  - `id`: Unique product identifier
  - `name`: Product name
  - `category`: Product category
  - `brand`: Product brand
  - `price`: Product price
  - `description`: Product description
  - `specifications`: Additional product attributes (flexible object)

## Data Model

### Product Schema
```json
{
  "id": "string",
  "name": "string", 
  "category": "string",
  "brand": "string",
  "price": "number",
  "description": "string",
  "specifications": {
    "weight": "string",
    "dimensions": "string",
    "color": "string",
    "material": "string"
  },
  "createdAt": "string",
  "updatedAt": "string"
}
```

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": [...],
  "count": "number"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "string",
    "message": "string"
  }
}
```

## Infrastructure as Code

### CDK Stack Components
- **API Gateway**: REST API with resource and method configurations
- **Lambda Functions**: Node.js functions with DynamoDB permissions
- **DynamoDB Table**: Table with appropriate indexes and permissions
- **IAM Roles**: Least privilege access for Lambda execution

## Sample Data Structure

The system will include 10 sample products across different categories:
- Electronics (smartphones, laptops)
- Clothing (shirts, shoes)
- Home & Garden (furniture, tools)
- Books (fiction, technical)

## Security Considerations

- Lambda functions use IAM roles with minimal required permissions
- API Gateway implements request validation
- DynamoDB access restricted to Lambda functions only
- No authentication required for this prototype

## Performance Considerations

- DynamoDB on-demand billing for cost optimization
- Lambda cold start mitigation through proper function sizing
- API Gateway caching disabled for development simplicity
