import type { Middleware } from "@/shared/types/index.js";

const requestLoggerMiddleware: Middleware = (req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - start;

        const dateTime = new Date()
            .toISOString()
            .replace("T", " ")
            .split(".")[0];

        const statusColor =
            res.statusCode >= 500
                ? "\x1b[31m"
                : res.statusCode >= 400
                    ? "\x1b[33m"
                    : res.statusCode >= 300
                        ? "\x1b[36m"
                        : "\x1b[32m";

        const methodColor =
            req.method === "GET"
                ? "\x1b[34m"
                : req.method === "POST"
                    ? "\x1b[35m"
                    : req.method === "PUT" || req.method === "PATCH"
                        ? "\x1b[36m"
                        : req.method === "DELETE"
                            ? "\x1b[31m"
                            : "\x1b[37m";

        const reset = "\x1b[0m";

        console.log(
            `${reset}[${dateTime}] ` +
            `${"\x1b[90m"}${String(duration).padStart(4)}ms${reset} ` +
            `${methodColor}${req.method.padEnd(7)}${reset} ` +
            `${statusColor}${res.statusCode}${reset} : ` +
            `${req.originalUrl}`
        );
    });

    next();
};

export default requestLoggerMiddleware;