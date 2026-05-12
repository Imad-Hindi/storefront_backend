# Storefront Backend Project.
A RESTful Storefront Backend APIs built using Node.js, Express, TypeScript, PostgreSQL, migration, and JWT authentication.


The following sections illustrate the endpoints and updated database after analysing the requirements, and are ready
for use by the frontend developers.

## API Endpoints (RESTful)
### Products
| Feature                    | Route                          | HTTP Verb | Auth Required |
| -------------------------- | ------------------------------ | --------- | ------------- |
| Get all products           | `/products`                    | GET       | No            |
| Get single product         | `/products/:id`                | GET       | No            |
| Create product             | `/products`                    | POST      | Yes           |
| Get products by category   | `/products/category/:category` | GET       | No            |


### Users
| Feature           | Route                 | HTTP Verb | Auth Required |
| ----------------- | --------------------- | --------- | ------------- |
| Get all users     | `/users`              | GET       | Yes           |
| Get single user   | `/users/:id`          | GET       | Yes           |
| Create user       | `/users`              | POST      | No            |
| Authenticate user | `/users/authenticate` | POST      | No            |  --> extra.


### Orders
| Feature                           | Route                                    | HTTP Verb | Auth Required |
| --------------------------------- | ---------------------------------------- | --------- | ------------- |
| Get all orders                    | `/orders`                                | GET       | Yes           |
| Get single order                  | `/orders/:id`                            | GET       | Yes           |
| Create order                      | `/orders`                                | POST      | Yes           |
| Update order                      | `/orders/:id`                            | PUT       | Yes           |  --> extra.
| Get current orders by user        | `/orders/user/:user_id`                  | GET       | Yes           |
| Get completed orders by user      | `/orders/user/:user_id/status_completed` | GET       | Yes           |
| Add product to order              | `/orders/:id/products`                   | POST      | Yes           |  --> extra.

### Dashboard
| Feature                           | Route                     | HTTP Verb | Auth Required |
| --------------------------------- | --------------------------| --------- | ------------- |
| Get top 5 popular products        | `/top_five_products`      | GET       | Yes           |


## Database Design (PostgreSQL)
### products Table
| Column   | Type          | Constraints |
| -------- | ------------- | ----------- |
| id       | SERIAL        | PRIMARY KEY |
| name     | VARCHAR(100)  | NOT NULL    |
| price    | FLOAT         | NOT NULL    |
| category | VARCHAR(100)  | NULL        |


### users Table
| Column          | Type         | Constraints |
| --------------- | ------------ | ----------- |
| id              | SERIAL       | PRIMARY KEY |
| firstname       | VARCHAR(100) | NOT NULL    |
| lastname        | VARCHAR(100) | NOT NULL    |
| password_digest | TEXT         | NOT NULL    |


### orders Table
| Column     | Type        | Constraints                                        |
| ---------- | ----------- | -------------------------------------------------- |
| id         | SERIAL      | PRIMARY KEY                                        |
| status     | VARCHAR(20) | NOT NULL CHECK (status IN ('active', 'completed')) |
| user_id    | INTEGER     | FOREIGN KEY REFERENCES users(id)                   |


### order_products Table
| Column     | Type    | Constraints                         |
| ---------- | ------- | ----------------------------------- |
| id         | SERIAL  | PRIMARY KEY                         |
| quantity   | INTEGER | NOT NULL                            |
| order_id   | INTEGER | FOREIGN KEY REFERENCES orders(id)   |
| product_id | INTEGER | FOREIGN KEY REFERENCES products(id) |

