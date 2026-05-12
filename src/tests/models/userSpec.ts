import { UserModel } from '../../models/user';
import resetDatabase from '../helpers/database';

const store = new UserModel();

describe('User Model', () => {

    beforeEach(async () => {
        await resetDatabase();
    });

    afterAll(async () => {
        await resetDatabase();
    });

    it('should have create method', () => {
        expect(store.create).toBeDefined();
    });

    it('should create user', async () => {
        const result = await store.create({
            firstname: 'Imad',
            lastname: 'Hindi',
            password: '123456'
        });

        expect(result.firstname).toEqual('Imad');
        expect(result.lastname).toEqual('Hindi');
    });

    it('should return all users', async () => {
        await store.create({
            firstname: 'Imad',
            lastname: 'Hindi',
            password: '123456'
        });

        const result = await store.index();

        expect(result.length).toBe(1);
    });

    it('should return specific user', async () => {
        const user = await store.create({
            firstname: 'Imad',
            lastname: 'Hindi',
            password: '123456'
        });

        const result = await store.show(user.id as number);
        expect(result.firstname).toEqual('Imad');
    });
});
