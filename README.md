## New functionality: cursors and aggregation

This project was extended with two additional routes that demonstrate efficient work with MongoDB data:

### 1. GET /products/cursor-expensive

This route uses a MongoDB cursor instead of loading all matching documents into memory at once with `toArray()` immediately.

#### Purpose
Efficiently iterate through large product datasets and return only the required number of documents.

#### Query params
- `minPrice` — minimum product price
- `limit` — maximum number of documents to return

#### Example request
```http
GET /products/cursor-expensive?minPrice=30&limit=10
Example response
{
  "message": "Products retrieved with cursor successfully.",
  "strategy": "cursor",
  "filters": {
    "minPrice": 30,
    "limit": 10
  },
  "count": 3,
  "products": [
    {
      "_id": "661111111111111111111111",
      "name": "Guide to Web Development",
      "price": 50,
      "description": "A comprehensive guide to web development.",
      "createdAt": "2026-03-30T10:00:00.000Z"
    }
  ]
}
```
Technical details
Uses find() to create a cursor
Uses sort({ price: -1 })
Uses limit(...)
Iterates documents with for await...of
More memory-efficient than collecting a very large dataset immediately
2. GET /products/stats

This route uses MongoDB Aggregation Pipeline to calculate statistics for the products collection.

Purpose

Collect summary information about products without processing documents manually in application code.

Aggregated metrics
total number of products
average price
minimum price
maximum price
total sum of all prices
count of unique product names
Example request
GET /products/stats
Example response
```
{
  "message": "Product statistics retrieved successfully.",
  "stats": {
    "totalProducts": 4,
    "averagePrice": 34.5,
    "minPrice": 15,
    "maxPrice": 50,
    "totalPriceSum": 138,
    "uniqueProductNamesCount": 4
  }
}
```
Technical details

The route uses:
```
$group
$sum
$avg
$min
$max
$addToSet
$project
$round
```
This allows the server to delegate statistical calculations directly to MongoDB.

Testing the new routes
```
Step 1. Insert test data
POST /products/create-many
```
```
Step 2. Test cursor route
GET /products/cursor-expensive?minPrice=30&limit=10
Expected result
response status 200
JSON contains:
"strategy": "cursor"
"count"
"products" array
only products with price >= 30 are returned
Step 3. Test aggregation route
GET /products/stats
Expected result
response status 200
JSON contains "stats"
fields:
totalProducts
averagePrice
minPrice
maxPrice
totalPriceSum
uniqueProductNamesCount