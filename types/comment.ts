export type CommentInput = {
  body: string;
  authorId: number;
};

export type Comment = {
  id: number;
  postId: number;
  body: string;
  author: { id: number; displayName: string };
  createdAt: string;
};
