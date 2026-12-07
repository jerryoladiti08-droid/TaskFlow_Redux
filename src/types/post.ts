// The shape of a post from JSONPlaceholder (https://jsonplaceholder.typicode.com/posts)
export interface Post {
  userId: number;
  id: number | string;
  title: string;
  body: string;
}

export type NewPost = Pick<Post, "userId" | "title" | "body">;