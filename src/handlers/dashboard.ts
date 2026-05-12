import express, { Request, Response } from 'express'
import { DashboardQueries } from '../services/dashboard'
import { verifyAuthToken } from '../middleware/auth';

const dashboard = new DashboardQueries()

const topFiveProducts = async (_req: Request, res: Response) => {
    const topProducts = await dashboard.topFiveProducts()
    res.json(topProducts)
}

const dashboardRoutes = (app: express.Application) => {
    app.get('/top_five_products', topFiveProducts)
}

export default dashboardRoutes