import express, { Request, Response } from "express";
import { OrderModel } from '../models/order';
import { verifyAuthToken } from '../middleware/auth';

const orderModel = new OrderModel();

const index = async (_req: Request, res: Response) => {
    const orders = await orderModel.index();
    res.json(orders);
};

const show = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const order = await orderModel.show(id);
    res.json(order);
}

const create = async (req: Request, res: Response) => {
    const order = await orderModel.create(req.body.user_id);
    res.json(order);
};

const update = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const order = await orderModel.update(id, req.body);
    res.json(order);
}

const CurrentOrdersByUser = async (req: Request, res: Response) => {
    const order = await orderModel.CurrentOrdersByUser(Number(req.params.user_id));
    res.json(order);
}

const completedOrdersByUser = async (req: Request, res: Response) => {
    const orders = await orderModel.completedOrdersByUser(Number(req.params.user_id));
    res.json(orders);
}

const addProductToOrder = async (_req: Request, res: Response) => {
    const orderId: number = Number(_req.params.id);
    const productId: number = parseInt(_req.body.product_id);
    const quantity: number = parseInt(_req.body.quantity);
    try {
        const addedProduct = await orderModel.addProductToOrder(quantity, orderId, productId);
        res.json(addedProduct);
    } catch (err) {
        res.status(400).json({ error: err instanceof Error ? err.message : err });
    }
}

const orderRouter = (app: express.Application) => {
    app.get('/orders', verifyAuthToken, index);
    app.get('/orders/:id', verifyAuthToken, show);
    app.post('/orders', verifyAuthToken, create);
    app.put('/orders/:id', verifyAuthToken, update);
    app.get('/orders/user/:user_id', verifyAuthToken, CurrentOrdersByUser);
    app.get('/orders/user/:user_id/status_completed', verifyAuthToken, completedOrdersByUser);
    app.post('/orders/:id/products', verifyAuthToken, addProductToOrder);
}

export default orderRouter;
