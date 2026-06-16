# Inventory & Order Management System

## Project Overview

This project is a compact full-stack Inventory & Order Management System built for a software engineering assessment. It includes:

- A FastAPI backend with SQLAlchemy and PostgreSQL
- A React + Vite frontend with Axios and basic CSS
- Docker and Docker Compose for one-command local setup

The system supports product, customer, and order management, along with transactional stock updates when orders are created.

## Project Structure

```text
inventory-system/
├── backend/
│   ├── app/
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml
├── .env.example
└── README.md
```

## Setup Instructions

### Prerequisites

- Docker
- Docker Compose

### Run the application

1. Optionally copy `.env.example` to `.env` and adjust values if needed.
2. Run:

```bash
docker compose up --build
```

### Application URLs

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:8000](http://localhost:8000)
- API docs: [http://localhost:8000/docs](http://localhost:8000/docs)

## Docker Commands

### Start

```bash
docker compose up --build
```

### Stop

```bash
docker compose down
```

### Stop and remove database volume

```bash
docker compose down -v
```

### Rebuild only

```bash
docker compose build
```

## API Endpoints

### Products

- `POST /products`
- `GET /products`
- `GET /products/{id}`
- `PUT /products/{id}`
- `DELETE /products/{id}`

### Customers

- `POST /customers`
- `GET /customers`
- `GET /customers/{id}`
- `DELETE /customers/{id}`

### Orders

- `POST /orders`
- `GET /orders`
- `GET /orders/{id}`
- `DELETE /orders/{id}`

### Dashboard

- `GET /dashboard`
- `GET /health`

## Business Rules Implemented

- Product `sku` is unique
- Product `quantity_in_stock` cannot be negative
- Customer `email` is unique
- Order creation validates:
  - Customer existence
  - Product existence
  - Positive requested quantities
  - Inventory availability
- Orders are rejected when stock is insufficient
- `total_amount` is calculated automatically
- Product stock is reduced automatically after successful order creation
- Order creation uses transaction-safe commit/rollback behavior

## Notes on Implementation

- Product and customer deletes are protected when referenced by orders
- Deleting an order restores stock quantities for its order items
- The frontend includes four pages:
  - Dashboard
  - Products
  - Customers
  - Orders
- The Orders page supports multiple order items even though the UI remains lightweight

## Environment Variables

### Backend

```env
DATABASE_URL=postgresql://postgres:postgres@db:5432/inventory_db
```

### Frontend

```env
VITE_API_URL=http://localhost:8000
```
