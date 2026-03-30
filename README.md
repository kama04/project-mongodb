# Passport Express Project

This is a training project built with Node.js and Express.js, featuring authentication using Passport Local Strategy, sessions via express-session, and data storage in MongoDB using the native MongoDB driver.

---

## 🚀 Features

### 🔐 Authentication
- Node.js + Express.js
- Passport Local Strategy
- User registration / login / logout
- Protected route `/protected`
- Session-based authentication (`express-session`)
- Password hashing with `bcrypt`
- Users stored using `insertOne()`

### 📦 Product Management
- `insertOne()` — create a product
- `insertMany()` — create multiple products
- `updateOne()` — update a product
- `updateMany()` — bulk update
- `replaceOne()` — full replacement
- `deleteOne()` — delete one product
- `deleteMany()` — delete multiple products
- `find()` — search products
- `$gte`, `$lte` — price filtering

---

## ⚙️ Installation

```bash
npm install
```

---

## 🛠️ Environment Variables (.env)

### Local MongoDB
```env
MONGO_URI=mongodb://127.0.0.1:27017
DB_NAME=passport-app
PORT=3000
SESSION_SECRET=super_secret_session_key
```

### MongoDB Atlas
```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/passport-app?retryWrites=true&w=majority
DB_NAME=passport-app
PORT=3000
SESSION_SECRET=super_secret_session_key
```

---

## ▶️ Run the project

```bash
npm run dev
```

or

```bash
npm start
```

👉 http://localhost:3000

---

# 🔐 AUTH ROUTES

## POST /auth/register

```json
{
  "email": "test@example.com",
  "password": "123456"
}
```

---

## POST /auth/login

```json
{
  "email": "test@example.com",
  "password": "123456"
}
```

---

## POST /auth/logout

---

## GET /protected

---

# 📦 PRODUCTS API

Base path:
```
/products
```

---

## ➕ CREATE ONE

```
POST /products/create
```

```json
{
  "name": "Book",
  "price": 29.99,
  "description": "Some text"
}
```

---

## ➕ CREATE MANY

```
POST /products/create-many
```

---

## ✏️ UPDATE ONE

```
PUT /products/update/:name
```

```json
{
  "price": 99,
  "description": "Updated"
}
```

---

## ✏️ UPDATE MANY

```
PUT /products/update-price
```

```json
{
  "price": 50
}
```

---

## 🔁 REPLACE

```
PUT /products/replace/:name
```

```json
{
  "name": "Book",
  "price": 120,
  "description": "New product"
}
```

---

## ❌ DELETE ONE

```
DELETE /products/delete/:name
```

---

## ❌ DELETE MANY

```
DELETE /products/delete-cheap
```

---

## 🔍 FIND EXPENSIVE

```
GET /products/find-expensive
```

---

## 🔍 FIND BY PRICE RANGE

```
GET /products/find-by-price-range?minPrice=20&maxPrice=100
```

---

# 📌 Routes Summary

```js
router.post('/create', createProductController);
router.post('/create-many', createProductsController);
router.put('/update/:name', updateProductsController);
router.put('/update-price', updateProductsController);
router.put('/replace/:name', replaceProductController);
router.delete('/delete/:name', deleteProductController);
router.delete('/delete-cheap', deleteProductsController);
router.get('/find-expensive', findProductsController);
router.get('/find-by-price-range', findProductsByPriceRange);
```

---

# 🧠 Notes

- MongoDB is used via the native driver
- No Mongoose
- Passwords are hashed using `bcrypt`
- Collections:
  - `users`
  - `products`

---

# 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Passport.js
- bcrypt
- express-session
- EJS
