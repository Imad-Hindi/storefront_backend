import { User } from '../../models/user';
import supertest from 'supertest';
import app from '../../server';

const request = supertest(app);

async function authUserAndGetToken(user: User): Promise<string> {
    // authuser and get token
    const response = await request.post('/users/authenticate/').send(user);
    const token = response.body.token;
    return token;
}

export { authUserAndGetToken };