import jwt from "jsonwebtoken";
import AppError from "./appError.js";
import type { JWTPayload } from "@/shared/types/index.js";

const JWT_SECRET_KEY = process.env["JWT_SECRET_KEY"]!;

const signJWT = (payload: JWTPayload): string => {
    try {
        return jwt.sign(payload, JWT_SECRET_KEY, {
            expiresIn: 3600 * 24
        });
    } catch (error) {
        throw new AppError("SERVER_ERROR", "Cannot sign JWT.", {
            payload
        });
    }
}

const verifyJWT = (token: string): JWTPayload | null => {
    try {
        return jwt.verify(token, JWT_SECRET_KEY) as JWTPayload;
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return null;
        }

        throw new AppError("SERVER_ERROR", "Cannot verify JWT.", {
            token
        });
    }
}


export {
    signJWT,
    verifyJWT
}
