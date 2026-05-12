import express from 'express'
import type { Request, Response } from 'express';
import cors from 'cors';
import userRouter from './handlers/users';
import productRouter from './handlers/products';
import orderRouter from './handlers/orders';
import dashboardRoutes from './handlers/dashboard';

const address: string = "127.0.0.1:3000";

const app: express.Application = express()
app.use(cors());
app.use(express.json());

userRouter(app);
productRouter(app);
orderRouter(app);
dashboardRoutes(app);

app.get('/', function (req: Request, res: Response) {
    res.send('This is Main Endpoint of Storefront API');
})

if (process.env.ENV !== 'test') {
    app.listen(3000, function () {
        console.log(`starting app on: ${address}`)
    })
}

export default app;
