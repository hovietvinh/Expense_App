# Simple Expense App

Simple API for employees to submit expense requests and admins to approve. RESTful API with JWT authentication.

## Requirements

- Docker & Docker Compose

## Run

```bash
docker-compose up --build
```

App: **http://localhost:3000**

## Test Accounts

| Role  | Username | Password |
|-------|----------|----------|
| Admin | admin    | admin123 |
| User  | user     | user123  |

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /auth/login | - | Login, get JWT |
| GET | /health | - | Health check |
| POST | /expenses | Bearer | Create request |
| GET | /expenses/my | Bearer | List own requests |
| GET | /expenses/all | Admin | List all requests |
| DELETE | /expenses/:id | Bearer | Delete (Pending only) |
| PATCH | /expenses/:id/approve | Admin | Approve |
| PATCH | /expenses/:id/reject | Admin | Reject |

## API Docs

Swagger: **http://localhost:3000/api-docs**
