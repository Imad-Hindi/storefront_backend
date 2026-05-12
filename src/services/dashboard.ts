import client from '../config/database'

export class DashboardQueries {

    // Get the top 5 most popular products
    async topFiveProducts(): Promise<{ name: string, price: number, order_id: string }[]> {
        try {
            //@ts-ignore
            const conn = await client.connect()
            const sql = `SELECT p.id, p.name, p.price, p.category, SUM(op.quantity) AS total_quantity 
            FROM products p JOIN order_products op 
            ON p.id = op.product_id 
            GROUP BY p.id, p.name, p.price, p.category 
            ORDER BY total_quantity DESC LIMIT 5;`

            const result = await conn.query(sql)
            conn.release()
            return result.rows
        } catch (err) {
            throw new Error(`unable get top 5 popular products: ${err}`)
        }
    }

}