import { Router } from "express";
import * as users from "../controllers/users.controller.ts";
import { validateUser } from "../middleware/validateUser.ts";

export const usersRouter = Router();

usersRouter.get("/users", users.list);
usersRouter.get("/users/:id", users.checkUserId, users.get);
usersRouter.post("/users", validateUser, users.create);
usersRouter.patch("/users/:id", users.checkUserId, validateUser, users.update);
usersRouter.delete("/users/:id", users.checkUserId, users.remove);
