"use client"; 

import { useEffect } from "react";

// Next.js 16 passes `retry`, which re-fetches the data and re-renders the page.
export default function PostsError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
      <h2 className="mb-2 text-xl font-bold">Couldn&apos;t load posts</h2>
      <p className="mb-6 text-muted">The posts service may be down. Check your connection and try again.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-xl bg-primary px-6 py-3 font-bold text-white hover:bg-primary-dark"
      >
        Try again
      </button>
    </div>
  );
}
