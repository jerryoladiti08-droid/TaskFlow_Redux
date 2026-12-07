"use client";

import { useState } from "react";
import Modal from "./Modal";
import { useAddPostMutation } from "@/lib/querypostSlice";
import PostForm from "./PostForm";

export default function AddPostButton() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addPost, { isLoading: isAdding, isError: addFailed, reset }] =
    useAddPostMutation();

  const openModal = () => {
    reset(); // clear an old error from a previous attempt
    setIsAddOpen(true);
  };

  const handleAdd = async (values: { title: string; body: string }) => {
    try {
      await addPost({ userId: 1, ...values }).unwrap();
      setIsAddOpen(false);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="shrink-0 rounded-xl bg-primary px-5 py-3 font-bold text-white hover:bg-primary-dark hover:cursor-pointer"
      >
        Add new post
      </button>

      <Modal
        open={isAddOpen}
        title="Add new post"
        onClose={() => setIsAddOpen(false)}
      >
        {addFailed && (
          <p className="mb-3 text-sm text-rose-600">
            Couldn&apos;t add the post. Please try again.
          </p>
        )}
        <PostForm
          submitLabel="Add post"
          isSaving={isAdding}
          onSubmit={handleAdd}
          onCancel={() => setIsAddOpen(false)}
        />
      </Modal>
    </>
  );
}
