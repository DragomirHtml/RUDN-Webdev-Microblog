import { Router } from "express";
import * as posts from "../controllers/posts.controller.ts";
import { validatePost } from "../middleware/validatePost.ts";

export const postsRouter = Router();

postsRouter.get("/posts", posts.list);
postsRouter.get("/posts/:id", posts.checkPostId, posts.get);
postsRouter.post("/posts", validatePost, posts.create);
postsRouter.patch("/posts/:id", posts.checkPostId, validatePost, posts.update);
postsRouter.delete("/posts/:id", posts.checkPostId, posts.remove);
