import { ProductModel } from '../../models/product';
import resetDatabase from '../helpers/database';

const store = new ProductModel();

describe('Product Model', () => {

  beforeEach(async () => {
    await resetDatabase();
  });

  afterAll(async () => {
        await resetDatabase();
    });

  it('1- should have create method', () => {
    expect(store.create).toBeDefined();
  });

  it('2- should create product', async () => {
    const result = await store.create({
      name: 'Gaming Laptop',
      price: 2000,
      category: 'Electronics'
    });

    expect(result.name).toEqual('Gaming Laptop');
  });

  it('3- should return all products', async () => {
    await store.create({
      name: 'Gaming Laptop',
      price: 2000,
      category: 'Electronics'
    });

    const result = await store.index();
    expect(result.length).toBe(1);
  });

  it('4- should return product by id', async () => {
    const product = await store.create({
      name: 'Mouse',
      price: 50,
      category: 'Accessories'
    });

    const result = await store.show(product.id as number);
    expect(result.name).toEqual('Mouse');
  });

  it('5- should return products by category', async () => {
    await store.create({
      name: 'Keyboard',
      price: 100,
      category: 'Accessories'
    });

    const result = await store.productsByCategory('Accessories');
    expect(result.length).toBe(1);
  });

  it('6- should return empty array for non-existing category', async () => {
    const result = await store.productsByCategory(
      'NonExistingCategory'
    );

    expect(result.length).toBe(0);
  });
});
