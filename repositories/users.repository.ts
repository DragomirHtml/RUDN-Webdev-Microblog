import { pool } from "../db/pool.ts";
import type { User, UserInput } from "../types/user.ts";

type UserRow = {
  id: number;
  email: string;
  display_name: string;
  created_at: Date;
};

function toUser(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    createdAt: row.created_at.toISOString(),
  };
}

export async function findAll() {
  const result = await pool.query<UserRow>("SELECT * FROM users ORDER BY id");
  return result.rows.map(toUser);
}

export async function findById(id: number) {
  const result = await pool.query<UserRow>("SELECT * FROM users WHERE id = $1", [id]);
  return result.rows[0] ? toUser(result.rows[0]) : null;
}

export async function insert(user: UserInput) {
  const result = await pool.query<UserRow>(
    "INSERT INTO users (email, display_name) VALUES ($1, $2) RETURNING *",
    [user.email, user.displayName],
  );
  return toUser(result.rows[0]);
}

export async function update(id: number, user: Partial<UserInput>) {
  const result = await pool.query<UserRow>(
    `UPDATE users
     SET email = COALESCE($1, email), display_name = COALESCE($2, display_name)
     WHERE id = $3 RETURNING *`,
    [user.email, user.displayName, id],
  );
  return result.rows[0] ? toUser(result.rows[0]) : null;
}

export async function deleteById(id: number) {
  const result = await pool.query("DELETE FROM users WHERE id = $1", [id]);
  return result.rowCount === 1;
}
