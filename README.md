# Storefront Backend Project
It is a RESTful backend API built using Node.js, Express, TypeScript, PostgreSQL, migration, and JWT authentication.

## Features: 
This application provides APIs for:
- User management and authentication.
- Implement Authorization using JWT.
- Product management.
- Orders and shopping cart functionality.
- Product popularity and other category filtering (Other Dashboard Queries).
- Automated tests using jasmine.

## Technologies Used
- Node.js
- Express
- Typescript
- PostgreSQL
- db-migrate (migration)
- bcrypt (password hashing)
- JWT (jsonwebtoken)
- jasmine (testing)
- supertest (for API testing)


## Setup and Installation
### 1- Clone the repository
---
   `git clone https://github.com/Imad-Hindi/storefront_backend.git`

### 2- Navigate to the project directory
---
   `cd storefront_backend`

### 3- Install dependencies
---
   `npm install`

### 4- Add Environment Variables
---
Create `.env` file in root dir:

```
POSTGRES_HOST = 127.0.0.1
POSTGRES_DB = storefront_dev
POSTGRES_PORT = 5432
POSTGRES_TEST_DB = storefront_test
POSTGRES_USER = <postgres>
POSTGRES_PASSWORD = <postgres password>
BCRYPT_PASSWORD = <doSaltToMyPassword>
SALT_ROUNDS = 10
JWT_SECRET = <mySuperSecretKeyForJWTs>
ENV = dev
```
- values inside **<>** are changable according your setup.
---
### 5- Add Database Configuration
---
Create `database.json` file in root dir:

```
{
  "dev": {
    "driver": "pg",
    "host": "127.0.0.1",
    "port": 5432,
    "database": "storefront_dev",
    "user": "postgres",
    "password": "postgres password"
  },
  "test": {
    "driver": "pg",
    "host": "127.0.0.1",
    "port": 5432,
    "database": "storefront_test",
    "user": "postgres",
    "password": "postgres password"
  }
}
```
---

## Database Setup
### 1- Create Database
Create both **development** and **testing** databases

PostgreSQL:
```
CREATE DATABASE storefront_dev;
CREATE DATABASE storefront_test;
```
- make sure the created databases names match the names in `database.json` file.

### 2- Run Migration
- For development, run:\
`npm run db:migrate`

- For testing, run:\
`npm run test:setup-db`

- to see full commands see `package.json` file.
---

## Project Run

### Start Development Server (for development)
- Will connect to **development** database\
cmd: `npm run dev`\
`starting app on: 127.0.0.1:3000` or `localhost:3000`


### Run Tests (for testing)
- Will connect to **test** database\
- The command will test **Database Models** and **APIs**\
cmd: `npm run test`


## Project structure:

```
├───migrations
│   └───sqls
├───spec
│   └───support
└───src
    ├───config
    ├───handlers
    ├───middleware
    ├───models
    ├───services
    └───tests
        ├───handlers
        ├───helpers
        ├───models
        └───services
```

