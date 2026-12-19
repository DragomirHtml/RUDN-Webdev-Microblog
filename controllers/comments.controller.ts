import type { NextFunction, Request, Response } from "express";
import * as comments from "../services/comments.service.ts";
import { parseId } from "./parseId.ts";

export function checkId(req: Request, res: Response, next: NextFunction) {
  const id = parseId(req.params.postId ?? req.params.id);
  if (!id) {
    res.status(400).json({ error: "Неверный id" });
    return;
  }
  res.locals.id = id;
  next();
}

export async function list(req: Request, res: Response) {
  const result = await comments.getComments(res.locals.id);
  if (result === null) {
    res.status(404).json({ error: "Пост не найден" });
    return;
  }
  res.json(result);
}

export async function create(req: Request, res: Response) {
  const comment = await comments.createComment(res.locals.id, req.body);
  if (comment === null) {
    res.status(404).json({ error: "Пост не найден" });
    return;
  }
  if (comment === undefined) {
    res.status(400).json({ error: "Автор не найден" });
    return;
  }
  res.status(201).json(comment);
}

export async function update(req: Request, res: Response) {
  const comment = await comments.updateComment(res.locals.id, req.body.body);
  if (!comment) {
    res.status(404).json({ error: "Комментарий не найден" });
    return;
  }
  res.json(comment);
}

export async function remove(req: Request, res: Response) {
  const deleted = await comments.deleteComment(res.locals.id);
  if (!deleted) {
    res.status(404).json({ error: "Комментарий не найден" });
    return;
  }
  res.status(204).end();
}
