import type { NextFunction, Request, Response } from "express";

export type Middleware =
    (req: Request, res: Response, next: NextFunction) => void;

export type Controller = (req: Request, res: Response) => void;

export type JWTPayload = {
    userId: string;
    userEmail: string;
}
