import { UserModel } from '../../models/user';
import { ProductModel } from '../../models/product';
import { OrderModel } from '../../models/order';

import resetDatabase from '../helpers/database';

const userStore = new UserModel();
const productStore = new ProductModel();
const orderStore = new OrderModel();

describe('Order Model', () => {

    beforeEach(async () => {
        await resetDatabase();
    });

    afterAll(async () => {
        await resetDatabase();
    });

    it('should create order', async () => {
        const user = await userStore.create({ firstname: 'Imad', lastname: 'Hindi', password: '123' });
        const order = await orderStore.create(user.id as number);
        expect(order.status).toEqual('active');
        expect(order.user_id).toEqual(user.id);
    });

    it('should return all orders', async () => {
        const user = await userStore.create({ firstname: 'Imad', lastname: 'Hindi', password: '123' });
        await orderStore.create(user.id as number);
        const result = await orderStore.index();
        expect(result.length).toBe(1);
    });

    it('should return order by id', async () => {
        const user = await userStore.create({ firstname: 'Imad', lastname: 'Hindi', password: '123' });
        const order = await orderStore.create(user.id as number);
        const result = await orderStore.show(order.id as number);
        expect(result.id).toEqual(order.id);
    });

    it('should get current orders by user', async () => {
        const user = await userStore.create({ firstname: 'Imad', lastname: 'Hindi', password: '123' });
        await orderStore.create(user.id as number);
        const result = await orderStore.CurrentOrdersByUser(user.id as number);
        expect(result[0].status).toEqual('active');
    });

    it('should get completed orders by user', async () => {
        const user = await userStore.create({ firstname: 'Completed', lastname: 'User', password: '123' });
        const product = await productStore.create({ name: 'Test Product', price: 100 });
        const order = await orderStore.create(user.id as number);
        // make order status as completed
        await orderStore.update(order.id as number, { status: 'completed' });
        // await orderStore.addProductToOrder(1, order.id as number, product.id as number);
        const result = await orderStore.completedOrdersByUser(user.id as number);
        expect(result[0].status).toEqual('completed');
    });

    it('should add product to order', async () => {
        const user = await userStore.create({ firstname: 'Imad', lastname: 'Hindi', password: '123' });
        const product = await productStore.create({ name: 'Test Add Product', price: 100 });
        const order = await orderStore.create(user.id as number);
        const addAmount = 2;
        const result = await orderStore.addProductToOrder(addAmount, order.id as number, product.id as number);
        expect(result).toBeDefined();
        expect(result.quantity).toEqual(addAmount);
        expect(result.order_id).toEqual(order.id);
        expect(result.product_id).toEqual(product.id);
    });
});
