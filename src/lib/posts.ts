import { cacheLife } from "next/cache";
import type { Post } from "@/types/post";


const API = process.env.POSTS_API_URL ?? "https://jsonplaceholder.typicode.com";


export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${API}/posts`);
  if (!res.ok) throw new Error(`Failed to load posts (status ${res.status})`);
  return (await res.json()) as Post[];
}

export async function getPost(id: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${API}/posts/${id}`);
  if (res.status === 404) return null; 
  if (!res.ok) throw new Error(`Failed to load post ${id} (status ${res.status})`);
  return (await res.json()) as Post;
}
