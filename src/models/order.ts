import client from '../config/database';

export type Order = {
    id?: number;
    user_id: number;
    status: string;
};

export class OrderModel {

    async index(): Promise<Order[]> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT * FROM orders';
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        } catch (err) {
            throw new Error(`Could not get orders. Error: ${err}`);
        }
    }

    async show(id: number): Promise<Order> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT * FROM orders WHERE id=$1';
            const result = await conn.query(sql, [id]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Could not find order ${id}. Error: ${err}`);
        }
    }

    async create(user_id: number): Promise<any> {
        try {
            const conn = await client.connect();
            const sql = "INSERT INTO orders (user_id, status) VALUES ($1, 'active') RETURNING *";
            const result = await conn.query(sql, [user_id]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Could not create order. Error: ${err}`);
        }
    }

    async update(id: number, order: Partial<Order>): Promise<Order> {
        try {
            const conn = await client.connect();
            const sql = "UPDATE orders SET status=$1 WHERE id=$2 RETURNING *";
            const result = await conn.query(sql, [order.status, id]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Could not update order ${id}. Error: ${err}`);
        }
    }

    //getOrdersByUser
    async CurrentOrdersByUser(user_id: number): Promise<Order[]> {
        try {
            const conn = await client.connect();
            const sql = "SELECT * FROM orders WHERE user_id=$1 AND status='active'";
            const result = await conn.query(sql, [user_id]);
            conn.release();
            return result.rows;
        } catch (err) {
            throw new Error(`Could not get orders for user ${user_id}. Error: ${err}`);
        }
    }

    //get completed orders by user
    async completedOrdersByUser(user_id: number): Promise<Order[]> {
        try {
            const conn = await client.connect();
            const sql = "SELECT * FROM orders WHERE user_id=$1 AND status='completed'";
            const result = await conn.query(sql, [user_id]);
            conn.release();
            return result.rows;
        } catch (err) {
            throw new Error(`Could not get completed orders for user ${user_id}. Error: ${err}`);
        }
    }

    async addProductToOrder(quantity: number, orderId: number, productId: number): Promise<any> {
        try {
            const ordersql = 'SELECT * FROM orders WHERE id=$1'
            const conn = await client.connect()
            const result = await conn.query(ordersql, [orderId])
            const order = result.rows[0]
            if (order.status !== "active") {
                throw new Error(`Could not add product ${productId} to order ${orderId} because order status is ${order.status}`)
            }
            conn.release()
        } catch (err) {
            throw new Error(`${err}`)
        }

        try {
            const conn = await client.connect()
            const sql = 'INSERT INTO order_products (quantity, order_id, product_id) VALUES($1, $2, $3) RETURNING *'
            const result = await conn.query(sql, [quantity, orderId, productId])
            const order_products = result.rows[0]
            conn.release()
            return order_products
        } catch (err) {
            throw new Error(`Could not add product ${productId} to order ${orderId}: ${err}`)
        }
    }
}