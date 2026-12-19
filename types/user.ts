export type UserInput = {
  email: string;
  displayName: string;
};

export type User = UserInput & {
  id: number;
  createdAt: string;
};
