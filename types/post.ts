export type PostInput = {
  title: string;
  body: string;
  authorId: number;
};

export type PostUpdate = Partial<Pick<PostInput, "title" | "body">>;

export type Post = {
  id: number;
  title: string;
  body: string;
  author: { id: number; displayName: string };
  commentsCount: number;
  createdAt: string;
};

export type PostFilters = {
  authorId?: number;
  q: string;
  sort: "new" | "old" | "title";
  limit: number;
  page: number;
};
