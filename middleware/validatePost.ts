import type { NextFunction, Request, Response } from "express";
import type { PostInput } from "../types/post.ts";

export function validatePost(req: Request, res: Response, next: NextFunction) {
  const { title, body, authorId } = req.body ?? {};
  const creating = req.method === "POST";
  const post: Partial<PostInput> = {};

  if (creating || title !== undefined) {
    if (typeof title !== "string" || !title.trim() || title.trim().length > 100) {
      res.status(400).json({ error: "Заголовок должен содержать от 1 до 100 символов" });
      return;
    }
    post.title = title.trim();
  }

  if (creating || body !== undefined) {
    if (typeof body !== "string" || !body.trim() || body.trim().length > 5000) {
      res.status(400).json({ error: "Текст поста должен содержать от 1 до 5000 символов" });
      return;
    }
    post.body = body.trim();
  }

  if (creating) {
    if (!Number.isInteger(authorId) || authorId < 1 || authorId > 2147483647) {
      res.status(400).json({ error: "Неверный id автора" });
      return;
    }
    post.authorId = authorId;
  }

  if (title === undefined && body === undefined) {
    res.status(400).json({ error: "Укажите заголовок или текст поста" });
    return;
  }

  req.body = post;
  next();
}
