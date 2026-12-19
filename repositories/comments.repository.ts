import { pool } from "../db/pool.ts";
import type { Comment, CommentInput } from "../types/comment.ts";

type CommentRow = {
  id: number;
  post_id: number;
  body: string;
  author_id: number;
  display_name: string;
  created_at: Date;
};

function toComment(row: CommentRow): Comment {
  return {
    id: row.id,
    postId: row.post_id,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    createdAt: row.created_at.toISOString(),
  };
}

const selectComments = `
  SELECT c.id, c.post_id, c.body, c.author_id, u.display_name, c.created_at
  FROM comments c JOIN users u ON u.id = c.author_id`;

export async function findByPost(postId: number) {
  const result = await pool.query<CommentRow>(
    `${selectComments} WHERE c.post_id = $1 ORDER BY c.created_at, c.id`,
    [postId],
  );
  return result.rows.map(toComment);
}

export async function findById(id: number) {
  const result = await pool.query<CommentRow>(
    `${selectComments} WHERE c.id = $1`,
    [id],
  );
  return result.rows[0] ? toComment(result.rows[0]) : null;
}

export async function insert(postId: number, comment: CommentInput) {
  const result = await pool.query<{ id: number }>(
    `INSERT INTO comments (post_id, body, author_id)
     SELECT $1, $2, id FROM users WHERE id = $3
     RETURNING id`,
    [postId, comment.body, comment.authorId],
  );
  return result.rows[0]?.id;
}

export async function update(id: number, body: string) {
  const result = await pool.query("UPDATE comments SET body = $1 WHERE id = $2", [body, id]);
  return result.rowCount === 1;
}

export async function deleteById(id: number) {
  const result = await pool.query("DELETE FROM comments WHERE id = $1", [id]);
  return result.rowCount === 1;
}
