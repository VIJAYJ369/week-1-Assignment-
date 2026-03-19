# 🛍️ MERN CRUD API — Products

A fully functional RESTful API built with **Express.js** and **MongoDB (Mongoose)** for managing Products, including input validation and centralized error handling.

---

## 📁 Project Structure

```
mern-crud-api/
├── server.js                   # Entry point
├── .env                        # Environment variables (do not commit)
├── .env.example                # Template for environment variables
├── package.json
├── models/
│   └── Product.js              # Mongoose schema & model
├── controllers/
│   └── productController.js    # Business logic (CRUD handlers)
├── routes/
│   └── productRoutes.js        # API route definitions
└── middleware/
    ├── validateProduct.js      # Express-Validator rules
    └── errorHandler.js         # Global error handling middleware
```

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) running locally **or** a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection string

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/mern-crud-db
```

> For MongoDB Atlas, replace the URI with your Atlas connection string.

### 4. Run the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server starts at: `http://localhost:3000`

---

## 📡 API Endpoints

Base URL: `/api/products`

| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| GET    | `/api/products`     | Get all products         |
| GET    | `/api/products/:id` | Get a single product     |
| POST   | `/api/products`     | Create a new product     |
| PUT    | `/api/products/:id` | Update a product         |
| DELETE | `/api/products/:id` | Delete a product         |

---

## 📦 Product Schema

| Field       | Type    | Required | Default   | Constraints         |
|-------------|---------|----------|-----------|---------------------|
| name        | String  | ✅ Yes    | —         | 2–100 chars         |
| description | String  | No       | `""`      | max 500 chars       |
| price       | Number  | ✅ Yes    | —         | > 0                 |
| category    | String  | No       | `General` | max 50 chars        |
| stock       | Number  | No       | `0`       | >= 0 (integer)      |
| inStock     | Boolean | No       | `true`    | Auto from stock     |
| createdAt   | Date    | —        | auto      | Mongoose timestamp  |
| updatedAt   | Date    | —        | auto      | Mongoose timestamp  |

---

## 🧪 Sample Requests (Postman / Thunder Client)

### Create Product
```http
POST /api/products
Content-Type: application/json

{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99,
  "category": "Electronics",
  "stock": 25
}
```

### Get All Products
```http
GET /api/products
```

With optional filters:
```http
GET /api/products?category=Electronics&inStock=true&sort=-price&page=1&limit=5
```

### Get Product by ID
```http
GET /api/products/64abc123def456789ghi012
```

### Update Product
```http
PUT /api/products/64abc123def456789ghi012
Content-Type: application/json

{
  "price": 899.99,
  "stock": 10
}
```

### Delete Product
```http
DELETE /api/products/64abc123def456789ghi012
```

---

## ✅ Skills Demonstrated

| Skill | Implementation |
|---|---|
| Express.js Fundamentals | Server setup, routing, middleware |
| MongoDB Schema Design | Mongoose model with types, constraints, timestamps |
| CRUD Operations | All 4 REST actions via Mongoose methods |
| REST API Best Practices | Proper HTTP verbs, status codes, endpoint naming |
| Error Handling Middleware | Centralized handler for Mongoose & server errors |
| Request Validation | Express-Validator with field-level error messages |
| Pagination & Filtering | `?page`, `?limit`, `?category`, `?sort` query params |

---

## 🛠️ Technologies Used

- **Node.js** — JavaScript runtime
- **Express.js** — Web framework
- **MongoDB** — NoSQL database
- **Mongoose** — ODM for MongoDB
- **express-validator** — Input validation & sanitization
- **dotenv** — Environment variable management
