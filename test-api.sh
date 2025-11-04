#!/bin/bash

API_URL="https://2amxgd861m.execute-api.us-east-1.amazonaws.com/prod"

echo "=== Product API Testing Script ==="
echo "API URL: $API_URL"
echo ""

echo "1. Testing GET /products (retrieve all products):"
curl -s "$API_URL/products" | jq .
echo ""

echo "2. Testing GET /products/prod-001 (retrieve specific product):"
curl -s "$API_URL/products/prod-001" | jq .
echo ""

echo "3. Testing GET /products/prod-005 (retrieve another product):"
curl -s "$API_URL/products/prod-005" | jq .
echo ""

echo "4. Testing error handling with non-existent product:"
curl -s "$API_URL/products/prod-999" | jq .
echo ""

echo "=== Testing Complete ==="
