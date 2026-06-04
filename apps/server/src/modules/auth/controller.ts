import authValidator from "./validator.js";
import authServices from "./service.js";
import { getJWTokenOptions } from "@/config/cookie.js";
import AppError from "@/shared/utils/appError.js";
import { ServiceErrorCode, type Controller } from "@/shared/types/index.js";

const me: Controller = async (req, res) => {
    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await authServices.me(req.session);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.USER_NOT_FOUND:
                return res.status(404).json({
                    message: "User not found.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(200).json({
        ...service.data
    });
}

const signIn: Controller = async (req, res) => {
    const validationResult = authValidator.signIn(req.body);
    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    const service = await authServices.signIn(validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.USER_NOT_FOUND:
                return res.status(404).json({
                    message: service.errorMessage || "User not found.",
                });
            case ServiceErrorCode.INVALID_CREDENTIALS:
                return res.status(401).json({
                    message: service.errorMessage || "Invalid Credentials.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res
        .status(200)
        .cookie("sessionCookie", service.data.token, getJWTokenOptions())
        .json({
            message: "You are signed-in."
        });
}

const signOut: Controller = async (req, res) => {
    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await authServices.signOut();
    if (!service.success) {
        switch (service.errorCode) {
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res
        .status(200)
        .cookie("sessionCookie", service.data.token, getJWTokenOptions())
        .json({
            message: "You are signed-out."
        });
}

const signUp: Controller = async (req, res) => {
    const validationResult = authValidator.signUp(req.body);
    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    const service = await authServices.signUp(validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.EMAIL_ALREADY_EXISTS:
                return res.status(409).json({
                    message: service.errorMessage || "Email already exists.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(201).json({
        message: "Account created."
    });
}

const authController = {
    me,
    signIn,
    signOut,
    signUp,
};

export default authController;
