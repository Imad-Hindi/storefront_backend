import supertest from 'supertest';
import app from '../../server';
import { User } from '../../models/user';
import { authUserAndGetToken } from '../helpers/auth_utils';
import resetDatabase from '../helpers/database';

const request = supertest(app);

describe('Users Handler', () => {

    beforeAll(async () => {
        await resetDatabase();
    });

    afterAll(async () => {
        await resetDatabase();
    });

    const testUser: User = {
        firstname: 'Test',
        lastname: 'User',
        password: 'password123'
    };

    it('should create user', async () => {
        const response = await request.post('/users').send(testUser);
        expect(response.status).toBe(200);
        expect(response.body.user).toBeDefined();
        expect(response.body.token).toBeDefined();
        testUser.id = response.body.user.id; // Store the created user's ID for later tests
    });

    it('should return all users', async () => {
        const token = await authUserAndGetToken(testUser);
        const response = await request.get('/users').set('Authorization', `Bearer ${token}`);
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should return specific user', async () => {
        const token = await authUserAndGetToken(testUser);
        const response = await request.get(`/users/${testUser.id}`).set('Authorization', `Bearer ${token}`);
        expect(response.status).toBe(200);
        expect(response.body.id).toEqual(testUser.id);
    });

});
