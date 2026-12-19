import * as comments from "../repositories/comments.repository.ts";
import * as posts from "../repositories/posts.repository.ts";
import type { CommentInput } from "../types/comment.ts";

export async function getComments(postId: number) {
  if (!(await posts.findById(postId))) return null;
  return comments.findByPost(postId);
}

export async function createComment(postId: number, comment: CommentInput) {
  if (!(await posts.findById(postId))) return null;
  const id = await comments.insert(postId, comment);
  if (!id) return undefined;
  return comments.findById(id);
}

export async function updateComment(id: number, body: string) {
  const updated = await comments.update(id, body);
  return updated ? comments.findById(id) : null;
}

export function deleteComment(id: number) {
  return comments.deleteById(id);
}
