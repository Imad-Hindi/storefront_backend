import express, { Request, Response } from "express";
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/user';
import { verifyAuthToken } from '../middleware/auth';

const userModel = new UserModel();

const index = async (_req: Request, res: Response) => {
    const users = await userModel.index();
    res.json(users);
};

const show = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const user = await userModel.show(id);
    res.json(user);
}

const create = async (req: Request, res: Response) => {
    const user = await userModel.create(req.body);
    const token = jwt.sign({ user }, process.env.JWT_SECRET as string);
    res.json({ user, token });
};

const authenticate = async (req: Request, res: Response) => {
    try {
        const u = await userModel.authenticate(req.body.firstname, req.body.lastname, req.body.password);

        if (!u) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        var token = jwt.sign({ user: u }, process.env.JWT_SECRET as string);
        res.json({ token });

    } catch (error) {
        res.status(401)
        res.json({ error })
    }
}

const userRouter = (app: express.Application) => {
    app.get('/users', verifyAuthToken, index);
    app.get('/users/:id', verifyAuthToken, show);
    app.post('/users', create);
    app.post("/users/authenticate", authenticate);
}

export default userRouter;