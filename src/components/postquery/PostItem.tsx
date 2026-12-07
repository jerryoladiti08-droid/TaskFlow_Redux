"use client";

import { useState } from "react";
import Modal from "./Modal";
import {
  useDeletePostMutation,
  useUpdatePostMutation,
} from "@/lib/querypostSlice";
import type { Post } from "@/types/post";
import PostForm from "./PostForm";

export default function PostItem({ post }: { post: Post }) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [
    updatePost,
    { isLoading: isUpdating, isError: updateFailed, reset: resetUpdate },
  ] = useUpdatePostMutation();
  const [
    deletePost,
    { isLoading: isDeleting, isError: deleteFailed, reset: resetDelete },
  ] = useDeletePostMutation();

  const openEdit = () => {
    resetUpdate(); // clear an old error from a previous attempt
    setIsEditOpen(true);
  };

  const openDelete = () => {
    resetDelete();
    setIsDeleteOpen(true);
  };

  const handleUpdate = async (values: { title: string; body: string }) => {
    try {
      await updatePost({ id: post.id, ...values }).unwrap();
      setIsEditOpen(false);
      return true;
    } catch {
      return false;
    }
  };

  const handleDelete = async () => {
    try {
      await deletePost(post.id).unwrap();
    } catch {}
  };
  const label =
    typeof post.id === "number" ? `#${post.id}` : `#${post.id.slice(0, 8)}`;

  return (
    <li className="rounded-2xl border border-line bg-white p-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
        Post {label}
      </p>
      <h2 className="mb-2 font-bold capitalize">{post.title}</h2>
      <p className="mb-4 line-clamp-3 text-sm text-muted">{post.body}</p>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={openEdit}
          className="rounded-xl border border-line px-4 py-1.5 text-sm font-semibold hover:border-primary"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={openDelete}
          className="rounded-xl border border-line px-4 py-1.5 text-sm font-semibold hover:border-rose-400 hover:text-rose-600"
        >
          Delete
        </button>
      </div>

      <Modal
        open={isEditOpen}
        title={`Edit post ${label}`}
        onClose={() => setIsEditOpen(false)}
      >
        {updateFailed && (
          <p className="mb-3 text-sm text-rose-600">
            Couldn&apos;t save. Note: JSONPlaceholder can&apos;t edit posts
            added in this app.
          </p>
        )}
        <PostForm
          initialTitle={post.title}
          initialBody={post.body}
          submitLabel="Save changes"
          isSaving={isUpdating}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditOpen(false)}
        />
      </Modal>

      <Modal
        open={isDeleteOpen}
        title="Delete post"
        onClose={() => setIsDeleteOpen(false)}
      >
        <p className="mb-6">
          Are you sure you want to delete <strong>Post {label}</strong>:{" "}
          <span className="capitalize">&ldquo;{post.title}&rdquo;</span>? This
          can&apos;t be undone.
        </p>
        {deleteFailed && (
          <p className="mb-3 text-sm text-rose-600">
            Couldn&apos;t delete this post. Please try again.
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setIsDeleteOpen(false)}
            className="rounded-xl border border-line px-5 py-2 font-semibold hover:border-gray-400"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="rounded-xl bg-rose-600 px-5 py-2 font-bold text-white hover:bg-rose-700 disabled:opacity-50"
          >
            {isDeleting ? "Deleting…" : "Yes, delete"}
          </button>
        </div>
      </Modal>
    </li>
  );
}
