import { Router } from "express";
import * as comments from "../controllers/comments.controller.ts";
import { validateComment } from "../middleware/validateComment.ts";

export const commentsRouter = Router();

commentsRouter.get("/posts/:postId/comments", comments.checkId, comments.list);
commentsRouter.post("/posts/:postId/comments", comments.checkId, validateComment, comments.create);
commentsRouter.patch("/comments/:id", comments.checkId, validateComment, comments.update);
commentsRouter.delete("/comments/:id", comments.checkId, comments.remove);
