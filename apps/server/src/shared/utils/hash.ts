import bcrypt from "bcrypt";
import AppError from "./appError.js";

const hashPassword = async (password: string): Promise<string> => {
    try {
        return await bcrypt.hash(password, 10);
    } catch (error) {
        throw new AppError("SERVER_ERROR", "Cannot hash password.", {
            error
        });
    }
}

const verifyPassword = async (password: string, hashedPassword: string
): Promise<boolean> => {
    try {
        return await bcrypt.compare(password, hashedPassword);
    } catch (error) {
        throw new AppError("SERVER_ERROR", "Cannot verify password.", {
            error
        });
    }
}

export {
    hashPassword,
    verifyPassword
}
