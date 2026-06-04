import { verifyJWT } from "@/shared/utils/jwt.js";
import type { Middleware } from "@/shared/types/index.js";

const authMiddleware: Middleware = (req, _res, next) => {
    req.session = null;

    const token = req.cookies["sessionCookie"];
    if (!token || typeof token !== "string") {
        return next();
    }

    const payload = verifyJWT(token);
    if (!payload) {
        return next();
    }

    req.session = { ...payload };

    next();
}

export default authMiddleware;
