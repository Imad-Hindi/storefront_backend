import app from "../../server";
import supertest from 'supertest';
import { authUserAndGetToken } from '../helpers/auth_utils';
import resetDatabase from "../helpers/database";
import { User } from "../../models/user";
import { Order } from "../../models/order";

const request = supertest(app);

let token = '';
let testUser: User = { firstname: '', lastname: '', password: '' };
let testOrder: Order = { user_id: 0, status: 'active' };

describe('Orders Handler', () => {

    beforeAll(async () => {
        await resetDatabase();

        //create user to get token for creating product
        testUser = {
            firstname: 'Test',
            lastname: 'User',
            password: 'password123'
        };
        const response = await request.post('/users').send(testUser);
        testUser.id = response.body.user.id; // Store the created user's ID for later tests
        token = response.body.token;

        testOrder = {
            user_id: testUser.id as number,
            status: 'active'
        };
        const orderResponse = await request.post('/orders').set('Authorization', `Bearer ${token}`).send(testOrder);
        testOrder.id = orderResponse.body.id; // Store the created order's ID for later tests
    });

    it('should create order', async () => {

        const createdOrder: Order = {
            user_id: testUser.id as number,
            status: 'active'
        };
        const response = await request.post('/orders').set('Authorization', `Bearer ${token}`).send(createdOrder);
        expect(response.status).toBe(200);
        expect(response.body.status).toEqual(createdOrder.status);
        expect(response.body.user_id).toEqual(createdOrder.user_id);

    });

    it('should return all orders', async () => {
        const response = await request.get('/orders').set('Authorization', `Bearer ${token}`);
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toEqual(2);
    });

    it('should return orders by user_id', async () => {
        const orderResponse = await request.get(`/orders/user/${testOrder.user_id}`).set('Authorization', `Bearer ${token}`);
        expect(orderResponse.status).toBe(200);
        expect(orderResponse.body[0].user_id).toEqual(testOrder.user_id);
        expect(Array.isArray(orderResponse.body)).toBe(true);
        expect(orderResponse.body.length).toEqual(2);
    });

    it('should get completed orders by user', async () => {
        
        // create order
        const completedOrder: Order = {
            user_id: testUser.id as number,
            status: 'active'
        };
        const orderResponse = await request.post('/orders').set('Authorization', `Bearer ${token}`).send(completedOrder);
        const orderId = orderResponse.body.id;

        // update order status to be completed
        await request.put(`/orders/${orderId}`).set('Authorization', `Bearer ${token}`).send({ status: 'completed' });

        const completedOrders = await request.get(
            `/orders/user/${testUser.id}/status_completed`).set(
            'Authorization', `Bearer ${token}`
            );
        expect(completedOrders.status).toBe(200);
        expect(Array.isArray(completedOrders.body)).toBe(true);
        expect(completedOrders.body.length).toEqual(1);
        expect(completedOrders.body[0].status).toEqual('completed');
        expect(completedOrders.body[0].user_id).toEqual(completedOrder.user_id);
    });

});
