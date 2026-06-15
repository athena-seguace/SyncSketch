import jwt from "jsonwebtoken";
import AppError from "./appError.js";
import type { JWTPayload } from "@/shared/types/index.js";
import type { SocketTokenPayload } from "@/modules/live/types.js";

const JWT_SECRET = process.env["JWT_SECRET"]!;
const SOCKET_TOKEN_SECRET = process.env["SOCKET_TOKEN_SECRET"]!;

const signJWT = (payload: JWTPayload): string => {
    try {
        return jwt.sign(payload, JWT_SECRET, {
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
        return jwt.verify(token, JWT_SECRET) as JWTPayload;
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return null;
        }

        throw new AppError("SERVER_ERROR", "Cannot verify JWT.", {
            token
        });
    }
}

const createSocketToken = (payload: Omit<SocketTokenPayload, "iat" | "exp">) => {
    try {
        return jwt.sign(payload, SOCKET_TOKEN_SECRET, {
            expiresIn: 3600
        });
    } catch (error) {
        throw new AppError("SOCKET_ERROR", "Cannot create socket token.", {
            payload
        });
    }
};

const verifySocketToken = (token: string): SocketTokenPayload | null => {
    try {
        return jwt.verify(token, SOCKET_TOKEN_SECRET) as SocketTokenPayload;
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return null;
        }

        throw new AppError("SOCKET_ERROR", "Cannot verify socket token.", {
            token
        });
    }
};

export {
    signJWT,
    verifyJWT,
    createSocketToken,
    verifySocketToken,
}
