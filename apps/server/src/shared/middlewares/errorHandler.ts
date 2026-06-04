import type { NextFunction, Request, Response } from "express";
import AppError from "@/shared/utils/appError.js";

const errorHandlerMiddleware = (
    error: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    const reset = "\x1b[0m";
    const red = "\x1b[31m";
    const yellow = "\x1b[33m";
    const cyan = "\x1b[36m";
    const gray = "\x1b[90m";
    const white = "\x1b[37m";

    const dateTime = new Date()
        .toISOString()
        .replace("T", " ")
        .split(".")[0];

    console.log(
        `\n${red}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${reset}`
    );
    console.log(`${red}ERROR OCCURRED${reset} ${gray}[${dateTime}]${reset}`);

    if (error instanceof AppError) {
        console.log(`${yellow}Type:${reset} ${cyan}AppError${reset} ${gray}[${error.type}]${reset}`);
        console.log(`${yellow}Message:${reset} ${white}${error.message}${reset}`);
        console.log(`${yellow}Peek:${reset} ${cyan}${JSON.stringify(error.peek, null, 2)}${reset}`);
        console.log(`${yellow}Stack:${reset}\n${gray}${error.stack}${reset}`);
    }
    else if (error instanceof Error) {
        console.log(`${yellow}Type:${reset} ${red}Generic Error${reset}`);
        console.log(`${yellow}Message:${reset} ${white}${error.message}${reset}`);
        console.log(`${yellow}Stack:${reset}\n${gray}${error.stack}${reset}`);
    }
    else {
        console.log(`${yellow}Type:${reset} ${red}Unknown Error${reset}`);
        console.log(`${yellow}Value:${reset} ${white}${String(error)}${reset}`);
    }

    console.log(`${red}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${reset}\n`);

    return res.status(500).json({
        message: "Internal Error."
    });
};

export default errorHandlerMiddleware;
