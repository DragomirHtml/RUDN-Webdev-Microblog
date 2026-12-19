import * as posts from "../repositories/posts.repository.ts";
import type { PostFilters, PostInput, PostUpdate } from "../types/post.ts";

export function getPosts(filters: PostFilters) {
  return posts.findAll(filters);
}

export function getPost(id: number) {
  return posts.findById(id);
}

export async function createPost(post: PostInput) {
  const id = await posts.insert(post);
  return id ? posts.findById(id) : null;
}

export async function updatePost(id: number, post: PostUpdate) {
  const updated = await posts.update(id, post);
  return updated ? posts.findById(id) : null;
}

export function deletePost(id: number) {
  return posts.deleteById(id);
}
