# 🏷️ Bynry Backend Intern Case Study – Inventory Management System

This repository contains my solution to the Backend Engineering Intern case study for **Bynry Inc**. The project simulates a simplified **B2B Inventory Management System** ("StockFlow").

---

## 📁 Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- REST APIs
- Dotenv

---

## 🧩 Features

### ✅ Product Creation API (`POST /api/products`)
- Adds a new product with unique SKU
- Sets initial quantity in a selected warehouse

### ✅ Low Stock Alert API (`GET /api/companies/:company_id/alerts/low-stock`)
- Returns products with low stock based on threshold
- Includes:
  - Product info
  - Warehouse info
  - Supplier details
  - Estimated days until stockout (based on recent sales)

---

## 🧠 Assumptions Made
- Sales data is tracked in a separate collection
- Threshold is stored per product
- Each company owns multiple warehouses
- Product bundles are stored as product references
- Alert is triggered only for products with sales activity

---

## 🔌 API Endpoints

### Add Product


### POST /api/products
{
  "name": "Test Product",
  "sku": "TEST-001",
  "price": 49.99,
  "warehouse_id": "64f1234567abcde123456789",
  "initial_quantity": 100
}


GET /api/companies/:company_id/alerts/low-stock

## 🗃️ Models
    Company
    Warehouse
    Product
    Inventory
    Supplier
    Sale

## Getting Started
Clone this repo

Install dependencies:

bash
Copy
Edit
npm install


## Run the project:

node server.js

