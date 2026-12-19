import type { NextFunction, Request, Response } from "express";
import * as posts from "../services/posts.service.ts";
import { parseId } from "./parseId.ts";

export function checkPostId(req: Request, res: Response, next: NextFunction) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Неверный id поста" });
    return;
  }
  res.locals.postId = id;
  next();
}

function positiveInt(value: unknown) {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null;
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : null;
}

export async function list(req: Request, res: Response) {
  const { authorId, q = "", sort = "new", limit = "10", page = "1" } = req.query;
  const author = authorId === undefined ? undefined : positiveInt(authorId);
  const size = positiveInt(limit);
  const number = positiveInt(page);

  if (author === null || !size || size > 50 || !number || typeof q !== "string" ||
      (sort !== "new" && sort !== "old" && sort !== "title")) {
    res.status(400).json({ error: "Неверные параметры ленты" });
    return;
  }

  if ((author !== undefined && author > 2147483647) || number > 2147483647) {
    res.json([]);
    return;
  }

  res.json(await posts.getPosts({ authorId: author, q: q.trim(), sort, limit: size, page: number }));
}

export async function get(req: Request, res: Response) {
  const post = await posts.getPost(res.locals.postId);
  if (!post) {
    res.status(404).json({ error: "Пост не найден" });
    return;
  }
  res.json(post);
}

export async function create(req: Request, res: Response) {
  const post = await posts.createPost(req.body);
  if (!post) {
    res.status(400).json({ error: "Автор не найден" });
    return;
  }
  res.status(201).json(post);
}

export async function update(req: Request, res: Response) {
  const post = await posts.updatePost(res.locals.postId, req.body);
  if (!post) {
    res.status(404).json({ error: "Пост не найден" });
    return;
  }
  res.json(post);
}

export async function remove(req: Request, res: Response) {
  const deleted = await posts.deletePost(res.locals.postId);
  if (!deleted) {
    res.status(404).json({ error: "Пост не найден" });
    return;
  }
  res.status(204).end();
}
