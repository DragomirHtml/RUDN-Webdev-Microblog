import type { Request, Response, NextFunction } from "express";
import * as users from "../services/users.service.ts";
import { parseId } from "./parseId.ts";

export function checkUserId(req: Request, res: Response, next: NextFunction) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Неверный id пользователя" });
    return;
  }
  res.locals.userId = id;
  next();
}

export async function list(req: Request, res: Response) {
  res.json(await users.getUsers());
}

export async function get(req: Request, res: Response) {
  const user = await users.getUser(res.locals.userId);
  if (!user) {
    res.status(404).json({ error: "Пользователь не найден" });
    return;
  }
  res.json(user);
}

export async function create(req: Request, res: Response) {
  const user = await users.createUser(req.body);
  res.status(201).json(user);
}

export async function update(req: Request, res: Response) {
  const user = await users.updateUser(res.locals.userId, req.body);
  if (!user) {
    res.status(404).json({ error: "Пользователь не найден" });
    return;
  }
  res.json(user);
}

export async function remove(req: Request, res: Response) {
  const deleted = await users.deleteUser(res.locals.userId);
  if (!deleted) {
    res.status(404).json({ error: "Пользователь не найден" });
    return;
  }
  res.status(204).end();
}
