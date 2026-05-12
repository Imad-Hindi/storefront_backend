import express, { Request, Response } from "express";
import { ProductModel } from '../models/product';
import { verifyAuthToken } from '../middleware/auth';

const productModel = new ProductModel();

const index = async (_req: Request, res: Response) => {
    const products = await productModel.index();
    res.json(products);
};

const show = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const product = await productModel.show(id);
    res.json(product);
}

const create = async (req: Request, res: Response) => {
    const product = await productModel.create(req.body);
    res.json(product);
};

const productsByCategory = async (req: Request, res: Response) => {
    const category = req.params.category
    const productsCategory = await productModel.productsByCategory(category)
    res.json(productsCategory)
}

const productRouter = (app: express.Application) => {
    app.get('/products', index);
    app.get('/products/:id', show);
    app.post('/products', verifyAuthToken, create);
    app.get('/products/category/:category', productsByCategory);
}

export default productRouter;
