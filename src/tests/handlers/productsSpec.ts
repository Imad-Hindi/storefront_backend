import { Product } from "../../models/product";
import app from "../../server";
import supertest from 'supertest';
import resetDatabase from "../helpers/database";

const request = supertest(app);

let token = '';

describe('Products Handler', () => {

    beforeAll(async () => {
        await resetDatabase();

        //create user to get token for creating product
        const response = await request.post('/users').send({
            firstname: 'Test',
            lastname: 'User',
            password: 'password123'
        });

        token = response.body.token;

    });

    const testProduct: Product = {
        name: 'Test Product',
        price: 100,
        category: 'Category'
    };

    it('should create product', async () => {

        const response = await request.post('/products').set('Authorization', `Bearer ${token}`).send(testProduct);
        expect(response.status).toBe(200);
        expect(response.body.name).toEqual(testProduct.name);
        testProduct.id = response.body.id; // Store the created product's ID for later tests
    });

    it('should return all products', async () => {
        const response = await request.get('/products');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toEqual(1);
    });

    it('should return specific product', async () => {
        const response = await request.get(`/products/${testProduct.id}`);
        expect(response.status).toBe(200);
        expect(response.body.id).toEqual(testProduct.id);
    });

    it('should return products by category', async () => {
        const response = await request.get(`/products/category/${testProduct.category}`);
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body[0].category).toEqual(testProduct.category);
    });

});

