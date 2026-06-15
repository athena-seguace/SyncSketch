import { Router } from "express";
import boardControllers from "./controller.js";

const boardRouter = Router();

boardRouter.get("/", boardControllers.getAll);
boardRouter.get("/:boardId", boardControllers.getConnectionToken);
boardRouter.get("/:boardId/access", boardControllers.getAccessList);
boardRouter.post("/", boardControllers.create);
boardRouter.put("/:boardId", boardControllers.updateCanvasContent);
boardRouter.post("/:boardId/access", boardControllers.createAccessRequest);
boardRouter.patch("/:boardId", boardControllers.update);
boardRouter.patch("/:boardId/access/:boardAccessId", boardControllers.updateAccess);
boardRouter.delete("/:boardId", boardControllers.remove);
boardRouter.delete("/:boardId/access/:boardAccessId", boardControllers.removeAccess);

export default boardRouter;
