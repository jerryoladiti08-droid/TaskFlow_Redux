import type { Metadata } from "next";
import PostQueryList from "@/components/postquery/PostQuery";
import AddPostButton from "@/components/postquery/AddPostButton";

export const metadata: Metadata = {
  title: "Posts (RTK Query)",
};

export default function PostQueryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Posts with RTK Query</h1>
          <p className="text-muted">
            Fetched in the browser with RTK Query, not on the server.
          </p>
        </div>
        <AddPostButton />
      </div>
      <PostQueryList />
    </div>
  );
}
