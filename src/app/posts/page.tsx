import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Posts",
};


export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">Posts</h1>
        <p className="text-muted">
          {posts.length} posts fetched on the server from JSONPlaceholder and cached for an hour.
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {posts.slice(0, 20).map((post) => (
          <li key={post.id}>
            <Link
              href={`/posts/${post.id}`}
              className="block h-full rounded-2xl border border-line bg-white p-6 transition-colors hover:border-primary"
            >
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
                Post #{post.id}
              </p>
              <h2 className="mb-2 font-bold capitalize">{post.title}</h2>
              <p className="line-clamp-2 text-sm text-muted">{post.body}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
