import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as cr from 'aws-cdk-lib/custom-resources';
import { Construct } from 'constructs';

export class ProductApiStack110420251236 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, 'ProductsTable110420251236', {
      tableName: 'ProductsTable110420251236',
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    // Enable auto scaling
    productsTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });

    productsTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });

    // Lambda Functions
    const getProductsFunction = new lambda.Function(this, 'GetProductsFunction110420251236', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'getProducts.handler',
      code: lambda.Code.fromAsset('../lambda'),
      environment: {
        TABLE_NAME: productsTable.tableName
      }
    });

    const getProductByIdFunction = new lambda.Function(this, 'GetProductByIdFunction110420251236', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'getProductById.handler',
      code: lambda.Code.fromAsset('../lambda'),
      environment: {
        TABLE_NAME: productsTable.tableName
      }
    });

    const seedDataFunction = new lambda.Function(this, 'SeedDataFunction110420251236', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'seedData.handler',
      code: lambda.Code.fromAsset('../lambda'),
      environment: {
        TABLE_NAME: productsTable.tableName
      },
      timeout: cdk.Duration.minutes(5)
    });

    // Grant permissions
    productsTable.grantReadData(getProductsFunction);
    productsTable.grantReadData(getProductByIdFunction);
    productsTable.grantWriteData(seedDataFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ProductApi110420251236', {
      restApiName: 'Product API 110420251236',
      description: 'API for accessing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key']
      }
    });

    const products = api.root.addResource('products');
    products.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));

    const productById = products.addResource('{id}');
    productById.addMethod('GET', new apigateway.LambdaIntegration(getProductByIdFunction));

    // Custom resource to seed data
    const seedDataProvider = new cr.Provider(this, 'SeedDataProvider110420251236', {
      onEventHandler: seedDataFunction
    });

    new cdk.CustomResource(this, 'SeedDataResource110420251236', {
      serviceToken: seedDataProvider.serviceToken
    });

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Product API URL'
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: productsTable.tableName,
      description: 'DynamoDB Table Name'
    });
  }
}
