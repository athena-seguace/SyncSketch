import { Router } from "express";
import authController from "./controller.js";

const authRouter = Router();

authRouter.get("/me", authController.me);
authRouter.post("/sign-out", authController.signOut);
authRouter.post("/sign-in", authController.signIn);
authRouter.post("/sign-up", authController.signUp);

export default authRouter;
