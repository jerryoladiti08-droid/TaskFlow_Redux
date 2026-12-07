"use client";

import { useGetPostsQuery } from "@/lib/querypostSlice";
import PostItem from "./PostItem";

export default function PostQuery() {
  const {
    data: posts,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetPostsQuery();

  if (isLoading) return <p className="text-muted">Loading posts…</p>;

  if (isError) {
    return (
      <div className="space-y-3">
        <p>Couldn&apos;t load posts.</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-xl bg-primary px-5 py-2 font-bold text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!posts || posts.length === 0)
    return <p className="text-muted">No posts found.</p>;

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => refetch()}
        disabled={isFetching}
        className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50 hover:cursor-pointer"
      >
        {isFetching ? "Refreshing…" : "Refresh"}
      </button>

      <ul className="grid gap-4 sm:grid-cols-2">
        {posts.slice(0, 20).map((post) => (
          <PostItem key={post.id} post={post} />
        ))}
      </ul>
    </div>
  );
}
