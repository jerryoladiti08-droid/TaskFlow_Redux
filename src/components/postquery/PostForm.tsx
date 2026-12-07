"use client";

import { useState, type FormEvent } from "react";

interface PostFormProps {
  initialTitle?: string;
  initialBody?: string;
  submitLabel: string;
  isSaving: boolean;

  onSubmit: (values: { title: string; body: string }) => Promise<boolean>;
  onCancel?: () => void;
  clearOnSuccess?: boolean;
}

export default function PostForm({
  initialTitle = "",
  initialBody = "",
  submitLabel,
  isSaving,
  onSubmit,
  onCancel,
  clearOnSuccess = false,
}: PostFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState(initialBody);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError("Enter a title and some text.");
      return;
    }
    setError(null);
    const saved = await onSubmit({ title: title.trim(), body: body.trim() });
    if (saved && clearOnSuccess) {
      setTitle("");
      setBody("");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        aria-label="Post title"
        className="w-full rounded-xl border border-line px-4 py-2 outline-none focus:border-primary"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write something…"
        aria-label="Post text"
        rows={3}
        className="w-full rounded-xl border border-line px-4 py-2 outline-none focus:border-primary"
      />
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-xl bg-primary px-5 py-2 font-bold text-white hover:bg-primary-dark disabled:opacity-50"
        >
          {isSaving ? "Saving…" : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-line px-5 py-2 font-semibold hover:border-gray-400"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
