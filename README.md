# Storefront Backend Project
A RESTful backend API for an online storefront built with Node.js, Express, TypeScript, PostgreSQL, and JWT authentication.

## Features
- User registration and authentication
- JWT-based authorization
- Product management endpoints
- Orders and shopping cart support
- Dashboard queries for product popularity and category filtering
- Automated tests using Jasmine and Supertest

## Technologies
- Node.js
- Express
- TypeScript
- PostgreSQL
- db-migrate
- bcrypt
- jsonwebtoken
- Jasmine
- Supertest

## Prerequisites
- Node.js (v18 or later recommended)
- PostgreSQL
- npm

## Setup
1. Clone the repository
```bash
git clone https://github.com/Imad-Hindi/storefront_backend.git
```
2. Navigate into the project directory
```bash
cd storefront_backend
```
3. Install dependencies
```bash
npm install
```

## Configuration
### Environment variables
Create a `.env` file in the project root and add your database and security values:

```env
POSTGRES_HOST=127.0.0.1
POSTGRES_DB=storefront_dev
POSTGRES_PORT=5432
POSTGRES_TEST_DB=storefront_test
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_postgres_password
BCRYPT_PASSWORD=your_salt_password
SALT_ROUNDS=10
JWT_SECRET=your_jwt_secret
ENV=dev
```

> Do not commit `.env` to source control.

### Database configuration
Create `database.json` in the project root with development and test connection settings:

```json
{
  "dev": {
    "driver": "pg",
    "host": "127.0.0.1",
    "port": 5432,
    "database": "storefront_dev",
    "user": "postgres",
    "password": "your_postgres_password"
  },
  "test": {
    "driver": "pg",
    "host": "127.0.0.1",
    "port": 5432,
    "database": "storefront_test",
    "user": "postgres",
    "password": "your_postgres_password"
  }
}
```

## Database Setup
1. Create the development and test databases in PostgreSQL:
```sql
CREATE DATABASE storefront_dev;
CREATE DATABASE storefront_test;
```
2. Run database migrations for the development environment:
```bash
npm run db:migrate
```
3. Prepare the test database:
```bash
npm run test:setup-db
```

## Scripts
- `npm run dev` — start the server in development mode with `nodemon`
- `npm run build` — compile TypeScript to JavaScript
- `npm start` — run the compiled production build
- `npm run db:migrate` — apply migrations to the development database
- `npm run db:rollback` — rollback the last migration in development
- `npm run db:migrate-test` — apply migrations in the test environment
- `npm run db:rollback-test` — rollback the last migration in the test environment
- `npm run test:setup-db` — reset and migrate the test database
- `npm run test` — build the project, prepare the test database, and run Jasmine tests

## Running the Project
Start the development server:
```bash
npm run dev
```
The app listens on `localhost:3000` by default.

Run tests:
```bash
npm run test
```

## Project Structure
```text
├── migrations
│   └── sqls
├── spec
│   └── support
└── src
    ├── config
    ├── handlers
    ├── middleware
    ├── models
    ├── services
    └── tests
        ├── handlers
        ├── helpers
        ├── models
        └── services
```

## API Reference
### Public endpoints
- `GET /` — root endpoint
- `GET /products` — list all products
- `GET /products/:id` — get a single product by ID
- `GET /products/category/:category` — list products by category
- `GET /top_five_products` — top five products by order volume
- `POST /users` — register a new user
- `POST /users/authenticate` — login and receive a JWT token

### Protected endpoints
Protected routes require a valid JWT in the `Authorization` header:
`Authorization: Bearer <token>`

- `GET /users` — list users
- `GET /users/:id` — get user details by ID
- `POST /products` — create a new product
- `GET /orders` — list all orders
- `GET /orders/:id` — get order details by ID
- `POST /orders` — create a new order
- `PUT /orders/:id` — update order status
- `GET /orders/user/:user_id` — list active orders for a user
- `GET /orders/user/:user_id/status_completed` — list completed orders for a user
- `POST /orders/:id/products` — add a product to an active order

## Request examples
### Register a user
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"firstname":"john","lastname":"doe","password":"strongpass"}'
```

### Authenticate and get a token
```bash
curl -X POST http://localhost:3000/users/authenticate \
  -H "Content-Type: application/json" \
  -d '{"firstname":"john","lastname":"doe","password":"strongpass"}'
```

Successful response:
```json
{
  "token": "<jwt-token>"
}
```

### Use the token for authenticated requests
```bash
curl -X GET http://localhost:3000/users \
  -H "Authorization: Bearer <jwt-token>"
```

### Create a product (authenticated)
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <jwt-token>" \
  -d '{"name":"Blue T-shirt","price":29.99,"category":"apparel"}'
```

### Create an order (authenticated)
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <jwt-token>" \
  -d '{"user_id":1}'
```

### Add a product to an active order
```bash
curl -X POST http://localhost:3000/orders/1/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <jwt-token>" \
  -d '{"product_id":2,"quantity":3}'
```

## Authentication flow
1. Register a user with `POST /users`
2. Authenticate with `POST /users/authenticate`
3. Receive a JWT token
4. Include `Authorization: Bearer <token>` for protected requests

## Troubleshooting
- Ensure PostgreSQL is running and the database names match `database.json`
- Confirm `.env` contains the correct `JWT_SECRET`, `BCRYPT_PASSWORD`, and `SALT_ROUNDS`
- If migrations fail, verify the database user has permission to create tables
- Run `npm run test:setup-db` before `npm run test` to reset the test database
- If authentication returns `Access denied, invalid token`, verify the token header is exactly:
  `Authorization: Bearer <token>`

## Contribution
Contributions are welcome:
- Open an issue for bugs or feature requests
- Create a branch for your changes
- Submit a pull request with clear details and test coverage

## License
This project uses the ISC license. See `package.json` for license information.

## Notes
- Verify that `.env` and `database.json` are configured before running migrations
- Use the test environment when running `npm run test`

