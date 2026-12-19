import type { NextFunction, Request, Response } from "express";

export function validateComment(req: Request, res: Response, next: NextFunction) {
  const { body, authorId } = req.body ?? {};
  if (typeof body !== "string" || !body.trim() || body.trim().length > 1000) {
    res.status(400).json({ error: "Комментарий должен содержать от 1 до 1000 символов" });
    return;
  }

  if (req.method === "POST") {
    if (!Number.isInteger(authorId) || authorId < 1 || authorId > 2147483647) {
      res.status(400).json({ error: "Неверный id автора" });
      return;
    }
    req.body = { body: body.trim(), authorId };
  } else {
    req.body = { body: body.trim() };
  }
  next();
}
