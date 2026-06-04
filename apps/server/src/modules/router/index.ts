import { Router } from "express";
import { authRouter } from "@/modules/auth/index.js";
import { boardRouter } from "@/modules/board/index.js";
import authMiddleware from "@/shared/middlewares/auth.js";
import requestLoggerMiddleware from "@/shared/middlewares/requestLogger.js";
import errorHandlerMiddleware from "@/shared/middlewares/errorHandler.js";

const centralRouter = Router();

centralRouter.use(requestLoggerMiddleware);
centralRouter.use(authMiddleware);
centralRouter.use("/api/auth", authRouter);
centralRouter.use("/api/boards", boardRouter);
centralRouter.use(errorHandlerMiddleware);

export default centralRouter;
