import boardValidator from "./validator.js";
import boardServices from "./service.js";
import AppError from "@/shared/utils/appError.js";
import { ServiceErrorCode, type Controller } from "@/shared/types/index.js";


const getAll: Controller = async (req, res) => {
    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.getAll(req.session);
    if (!service.success) {
        switch (service.errorCode) {
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(200).json({
        boards: service.data
    });
}

const getConnectionToken: Controller = async (req, res) => {
    const validationResult = boardValidator.get({ ...req.params });
    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.getConnectionToken(req.session, validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.BOARD_NOT_FOUND:
                return res.status(404).json({
                    message: service.errorMessage || "Board not found.",
                });
            case ServiceErrorCode.BOARD_ACCESS_DENIED:
                return res.status(403).json({
                    message: service.errorMessage || "Board access denied.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(200).json({
        connectionToken: service.data.connectionToken
    });
}

const getAccessList: Controller = async (req, res) => {
    const validationResult = boardValidator.getAccessList({ ...req.params });
    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.getAccessList(req.session, validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.BOARD_NOT_FOUND:
                return res.status(404).json({
                    message: service.errorMessage || "Board not found.",
                });
            case ServiceErrorCode.BOARD_ACCESS_DENIED:
                return res.status(403).json({
                    message: service.errorMessage || "Board access denied.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(200).json({
        accessList: service.data
    });
}

const create: Controller = async (req, res) => {
    const validationResult = boardValidator.create({ ...req.body });
    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.create(req.session, validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(201).json({
        message: "Board created successfully.",
    });
}

const updateCanvasContent: Controller = async (req, res) => {
    const validationResult = boardValidator.updateCanvasContent({ ...req.body, ...req.params });
    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.updateCanvasContent("INTERNAL", validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(200).json({
        message: "Canvas content updated.",
    });
}

const createAccessRequest: Controller = async (req, res) => {
    const validationResult = boardValidator.createAccessRequest({
        ...req.params,
        ...req.body,
    });

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.createAccessRequest(req.session, validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.BOARD_NOT_FOUND:
                return res.status(404).json({
                    message: service.errorMessage || "Board not found.",
                });
            case ServiceErrorCode.BOARD_ACCESS_DENIED:
                return res.status(403).json({
                    message: service.errorMessage || "Board access denied.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(201).json({
        message: "Board access request created successfully.",
    });
}

const update: Controller = async (req, res) => {
    const validationResult = boardValidator.update({
        ...req.params,
        ...req.body,
    });

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.update(req.session, validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.BOARD_NOT_FOUND:
                return res.status(404).json({
                    message: service.errorMessage || "Board not found.",
                });
            case ServiceErrorCode.BOARD_ACCESS_DENIED:
                return res.status(403).json({
                    message: service.errorMessage || "Board access denied.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(200).json({
        message: "Board updated successfully.",
    });
}

const updateAccess: Controller = async (req, res) => {
    const validationResult = boardValidator.updateAccess({
        ...req.params,
        ...req.body,
    });

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.updateAccess(req.session, validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.BOARD_ACCESS_NOT_FOUND:
                return res.status(404).json({
                    message: service.errorMessage || "Board access not found.",
                });
            case ServiceErrorCode.BOARD_ACCESS_DENIED:
                return res.status(403).json({
                    message: service.errorMessage || "Board access denied.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(200).json({
        message: "Board access updated successfully.",
    });
}

const remove: Controller = async (req, res) => {
    const validationResult = boardValidator.remove({
        ...req.params,
    });

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.remove(req.session, validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.BOARD_NOT_FOUND:
                return res.status(404).json({
                    message: service.errorMessage || "Board not found.",
                });
            case ServiceErrorCode.BOARD_ACCESS_DENIED:
                return res.status(403).json({
                    message: service.errorMessage || "Board access denied.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(200).json({
        message: "Board removed successfully.",
    });
}

const removeAccess: Controller = async (req, res) => {
    const validationResult = boardValidator.removeAccess({
        ...req.params,
    });

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid Input.",
            issues: validationResult.issues
        });
    }

    if (!req.session) {
        return res.status(401).json({
            message: "You are not signed-in.",
        });
    }

    const service = await boardServices.removeAccess(req.session, validationResult.data);
    if (!service.success) {
        switch (service.errorCode) {
            case ServiceErrorCode.BOARD_ACCESS_NOT_FOUND:
                return res.status(404).json({
                    message: service.errorMessage || "Board access not found.",
                });
            case ServiceErrorCode.BOARD_ACCESS_DENIED:
                return res.status(403).json({
                    message: service.errorMessage || "Board access denied.",
                });
            default:
                throw new AppError("SERVER_ERROR", "Unexpected service error code.");
        }
    }

    return res.status(200).json({
        message: "Board access removed successfully.",
    });
}

const boardControllers = {
    getAll,
    getConnectionToken,
    getAccessList,
    create,
    updateCanvasContent,
    createAccessRequest,
    update,
    updateAccess,
    remove,
    removeAccess
};

export default boardControllers;
