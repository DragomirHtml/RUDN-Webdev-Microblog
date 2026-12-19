import type { NextFunction, Request, Response } from "express";
import type { UserInput } from "../types/user.ts";

export function validateUser(req: Request, res: Response, next: NextFunction) {
  const { email, displayName } = req.body ?? {};
  const user: Partial<UserInput> = {};

  if (req.method === "POST" || email !== undefined) {
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+$/.test(email.trim())) {
      res.status(400).json({ error: "Неверный email" });
      return;
    }
    user.email = email.trim();
  }

  if (req.method === "POST" || displayName !== undefined) {
    if (typeof displayName !== "string" || !displayName.trim() || displayName.trim().length > 50) {
      res.status(400).json({ error: "Имя должно содержать от 1 до 50 символов" });
      return;
    }
    user.displayName = displayName.trim();
  }

  if (email === undefined && displayName === undefined) {
    res.status(400).json({ error: "Укажите email или имя" });
    return;
  }

  req.body = user;
  next();
}
