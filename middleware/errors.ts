import type { Request, Response, NextFunction } from "express";

export function notFound(req: Request, res: Response) {
  res.status(404).json({ error: "Маршрут не найден" });
}

export function handleError(error: unknown, req: Request, res: Response, next: NextFunction) {
  if (error instanceof SyntaxError || error instanceof URIError) {
    res.status(400).json({ error: "Некорректный запрос" });
    return;
  }
  if (error instanceof Error && "code" in error && error.code === "23505") {
    res.status(409).json({ error: "Email уже занят" });
    return;
  }
  res.status(500).json({ error: "Ошибка сервера" });
}
