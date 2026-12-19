import * as users from "../repositories/users.repository.ts";
import type { UserInput } from "../types/user.ts";

export function getUsers() {
  return users.findAll();
}

export function getUser(id: number) {
  return users.findById(id);
}

export function createUser(user: UserInput) {
  return users.insert(user);
}

export function updateUser(id: number, user: Partial<UserInput>) {
  return users.update(id, user);
}

export function deleteUser(id: number) {
  return users.deleteById(id);
}
