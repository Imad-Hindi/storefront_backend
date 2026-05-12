import jwt from 'jsonwebtoken';

import { Request, Response, NextFunction } from 'express';

export const verifyAuthToken = (req: Request, res: Response, next: NextFunction) => {
    try {
        const header = req.headers.authorization;
        const token = header?.split(' ')[1];

        jwt.verify(token as string, process.env.JWT_SECRET as string);
        next();
    } catch (err) {
        res.status(401).json('Access denied, invalid token');
    }
};
