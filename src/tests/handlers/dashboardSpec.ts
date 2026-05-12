import app from "../../server";
import supertest from 'supertest';
import resetDatabase from "../helpers/database";
import { User } from "../../models/user";
import { Order } from "../../models/order";
import { Product } from "../../models/product";

const request = supertest(app);

let token = '';

let testUser: User = { firstname: '', lastname: '', password: '' };
let testProduct: Product = { name: '', price: 0 };
let testOrder: Order = { user_id: 0, status: 'active' };

describe('Dashboard Services Handler', () => {

    beforeAll(async () => {
        await resetDatabase();

        //create user to get token for creating product
        testUser = {
            firstname: 'Test',
            lastname: 'User',
            password: 'password123'
        };
        const userResponse = await request.post('/users').send(testUser);
        testUser.id = userResponse.body.user.id; // Store the created user's ID for later tests
        token = userResponse.body.token;

    });

    it('Return empty array when no products exist', async () => {

        const response = await request.get('/top_five_products').set('Authorization', `Bearer ${token}`);
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBe(0);
    });

    it('should return top five products', async () => {

        // Create 6 products, orders for each product, 
        // and add products to orders with increasing quantity to ensure they have different total sales
        for (let i = 1; i <= 6; i++) {
            const productResponse = await request.post('/products').set('Authorization', `Bearer ${token}`).send({
                name: `Product ${i}`,
                price: i * 10,
                category: 'Category'
            });
            testProduct.id = productResponse.body.id; // Store the created product's ID for later tests

            // Create an order for each product
            const orderResponse = await request.post('/orders').set('Authorization', `Bearer ${token}`).send({
                user_id: testUser.id,
                status: 'active'
            });
            testOrder.id = orderResponse.body.id;

            await request.post(`/orders/${testOrder.id}/products`).set('Authorization', `Bearer ${token}`).send({
                product_id: testProduct.id,
                quantity: i
            });
        }

        const response = await request.get('/top_five_products').set('Authorization', `Bearer ${token}`);
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeLessThanOrEqual(5);
    });

});