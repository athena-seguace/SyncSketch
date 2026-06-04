import type { AppErrorType } from "@/shared/types/index.js";

class AppError extends Error {
    type: AppErrorType;
    peek: {};

    constructor(type: AppErrorType, message: string, peek: {} = {}) {
        super(message);
        this.type = type;
        this.peek = peek;
    }
}

export default AppError;
