import { Request,Response,NextFunction } from "express";
import { appError } from "../types/item.types";
import { timeStamp } from "node:console";

export const globalErrorHander =(err: Error,req: Request, res: Response, next: NextFunction): void => {
    const statusCode = err instanceof appError ? err.statusCode:500;
    const massage = err.message || 'Internal Sever Error'
    console.error(`[Error] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${massage})`);
    res.status(statusCode).json({
        status: 'error',
        statusCode,
        massage,
        path:req.originalUrl,
        timeStamp: new Date().toLocaleDateString()
    })
};