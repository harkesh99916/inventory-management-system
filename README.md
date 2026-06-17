# Inventory & Order Management System

## Project Overview

This project is a compact full-stack Inventory & Order Management System built for a software engineering assessment. It includes:

- A FastAPI backend with SQLAlchemy and PostgreSQL
- A React + Vite frontend with Axios and responsive CSS
- Docker and Docker Compose for one-command local setup

The system supports product, customer, and order management, along with transactional stock updates when orders are created.

---

## Live Deployment

### Frontend Application

https://inventory-management-system-lilac-five.vercel.app/

### Backend API

https://inventory-management-system-7x9g.onrender.com

### API Documentation

https://inventory-management-system-7x9g.onrender.com/docs

### Docker Hub Image

https://hub.docker.com/r/harkesh99916/inventory-backend

### GitHub Repository

https://github.com/harkesh99916/inventory-management-system

---

## Project Structure

```text
inventory-management-system/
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

---

## Features

### Dashboard

- Total Products
- Total Customers
- Total Orders
- Low Stock Products

### Product Management

- Create Product
- View Product List
- Update Product
- Delete Product
- SKU Uniqueness Validation

### Customer Management

- Create Customer
- View Customer List
- Delete Customer
- Email Uniqueness Validation

### Order Management

- Create Orders
- View Orders
- View Order Details
- Delete Orders
- Automatic Stock Updates
- Automatic Total Calculation

---

## Technology Stack

### Backend

- Python 3.12
- FastAPI
- SQLAlchemy
- PostgreSQL
- Pydantic

### Frontend

- React
- Vite
- Axios
- CSS

### Infrastructure

- Docker
- Docker Compose

### Deployment

- Render
- Vercel
- Docker Hub

---

## Setup Instructions

### Prerequisites

- Docker
- Docker Compose

### Run the Application

Clone the repository:

```bash
git clone https://github.com/harkesh99916/inventory-management-system.git
cd inventory-management-system
```

Start all services:

```bash
docker compose up --build
```

---

## Application URLs

### Local Development

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### Production Deployment

- Frontend: https://inventory-management-system-lilac-five.vercel.app/
- Backend API: https://inventory-management-system-7x9g.onrender.com
- API Documentation: https://inventory-management-system-7x9g.onrender.com/docs

---

## Docker Commands

### Start Services

```bash
docker compose up --build
```

### Stop Services

```bash
docker compose down
```

### Stop and Remove Database Volume

```bash
docker compose down -v
```

### Rebuild Containers

```bash
docker compose build
```

---

## API Endpoints

### Products

| Method | Endpoint       |
| ------ | -------------- |
| POST   | /products      |
| GET    | /products      |
| GET    | /products/{id} |
| PUT    | /products/{id} |
| DELETE | /products/{id} |

### Customers

| Method | Endpoint        |
| ------ | --------------- |
| POST   | /customers      |
| GET    | /customers      |
| GET    | /customers/{id} |
| DELETE | /customers/{id} |

### Orders

| Method | Endpoint     |
| ------ | ------------ |
| POST   | /orders      |
| GET    | /orders      |
| GET    | /orders/{id} |
| DELETE | /orders/{id} |

### Dashboard

| Method | Endpoint   |
| ------ | ---------- |
| GET    | /dashboard |
| GET    | /health    |

---

## Business Rules Implemented

### Product Rules

- Product SKU must be unique
- Product stock quantity cannot be negative

### Customer Rules

- Customer email must be unique

### Order Rules

- Customer must exist
- Product must exist
- Quantity must be greater than zero
- Inventory must be available
- Orders are rejected when stock is insufficient
- Total amount is calculated automatically
- Product stock is reduced automatically
- Transaction-safe commit and rollback behavior

---

## Additional Behaviors

- Product deletion is restricted when referenced by existing orders
- Customer deletion is restricted when referenced by existing orders
- Deleting an order restores product inventory
- Responsive UI for desktop and mobile devices
- Scrollable product, customer, and order lists
- Order details view with responsive layout

---

## Environment Variables

### Backend

```env
DATABASE_URL=postgresql://postgres:postgres@db:5432/inventory_db
```

### Frontend

```env
VITE_API_URL=http://localhost:8000
```

### Production Frontend

```env
VITE_API_URL=https://inventory-management-system-7x9g.onrender.com
```

---

## Docker Hub

Backend Image:

https://hub.docker.com/r/harkesh99916/inventory-backend

Pull image:

```bash
docker pull harkesh99916/inventory-backend:latest
```

---

## Author

Harkesh

GitHub:
https://github.com/harkesh99916

Project:
https://github.com/harkesh99916/inventory-management-system
