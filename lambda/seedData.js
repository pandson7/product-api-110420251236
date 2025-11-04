const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    id: 'prod-001',
    name: 'iPhone 15 Pro',
    category: 'Electronics',
    brand: 'Apple',
    price: 999.99,
    description: 'Latest iPhone with advanced camera system',
    specifications: {
      weight: '187g',
      dimensions: '146.6 x 70.6 x 8.25 mm',
      color: 'Titanium Blue',
      storage: '128GB'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-002',
    name: 'MacBook Pro 14"',
    category: 'Electronics',
    brand: 'Apple',
    price: 1999.99,
    description: 'Professional laptop with M3 chip',
    specifications: {
      weight: '1.6kg',
      dimensions: '31.26 x 22.12 x 1.55 cm',
      color: 'Space Gray',
      processor: 'M3 Pro'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-003',
    name: 'Cotton T-Shirt',
    category: 'Clothing',
    brand: 'Nike',
    price: 29.99,
    description: 'Comfortable cotton t-shirt for everyday wear',
    specifications: {
      material: '100% Cotton',
      sizes: 'S, M, L, XL',
      color: 'Navy Blue',
      care: 'Machine washable'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-004',
    name: 'Running Shoes',
    category: 'Clothing',
    brand: 'Adidas',
    price: 129.99,
    description: 'Lightweight running shoes with boost technology',
    specifications: {
      material: 'Synthetic mesh',
      sizes: '7-12 US',
      color: 'Black/White',
      technology: 'Boost midsole'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-005',
    name: 'Office Chair',
    category: 'Home & Garden',
    brand: 'Herman Miller',
    price: 599.99,
    description: 'Ergonomic office chair with lumbar support',
    specifications: {
      weight: '18kg',
      dimensions: '68 x 68 x 104 cm',
      material: 'Mesh and plastic',
      warranty: '12 years'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-006',
    name: 'Garden Tool Set',
    category: 'Home & Garden',
    brand: 'Fiskars',
    price: 89.99,
    description: 'Complete garden tool set with carrying case',
    specifications: {
      pieces: '10 tools',
      material: 'Stainless steel',
      handle: 'Ergonomic grip',
      case: 'Included'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-007',
    name: 'The Great Gatsby',
    category: 'Books',
    brand: 'Scribner',
    price: 14.99,
    description: 'Classic American novel by F. Scott Fitzgerald',
    specifications: {
      pages: '180',
      format: 'Paperback',
      language: 'English',
      isbn: '978-0-7432-7356-5'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-008',
    name: 'Clean Code',
    category: 'Books',
    brand: 'Prentice Hall',
    price: 49.99,
    description: 'A handbook of agile software craftsmanship',
    specifications: {
      pages: '464',
      format: 'Paperback',
      language: 'English',
      author: 'Robert C. Martin'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-009',
    name: 'Wireless Headphones',
    category: 'Electronics',
    brand: 'Sony',
    price: 299.99,
    description: 'Noise-canceling wireless headphones',
    specifications: {
      battery: '30 hours',
      connectivity: 'Bluetooth 5.0',
      weight: '254g',
      features: 'Active noise canceling'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-010',
    name: 'Coffee Maker',
    category: 'Home & Garden',
    brand: 'Breville',
    price: 199.99,
    description: 'Programmable drip coffee maker with thermal carafe',
    specifications: {
      capacity: '12 cups',
      material: 'Stainless steel',
      features: 'Programmable, Auto shut-off',
      warranty: '2 years'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

exports.handler = async (event) => {
  try {
    console.log('Seeding data to DynamoDB table:', process.env.TABLE_NAME);
    
    for (const product of sampleProducts) {
      const command = new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: product
      });
      
      await docClient.send(command);
      console.log(`Inserted product: ${product.id}`);
    }

    return {
      Status: 'SUCCESS',
      PhysicalResourceId: 'seed-data-resource',
      Data: {
        Message: `Successfully seeded ${sampleProducts.length} products`
      }
    };
  } catch (error) {
    console.error('Error seeding data:', error);
    return {
      Status: 'FAILED',
      PhysicalResourceId: 'seed-data-resource',
      Reason: error.message
    };
  }
};
