import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPost } from "@/lib/posts";


export async function generateStaticParams() {
  return [1, 2, 3, 4, 5].map((id) => ({ id: String(id) }));
}

export async function generateMetadata({ params }: PageProps<"/posts/[id]">): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  return { title: post ? post.title : "Post not found" };
}

async function PostDetails({ params }: Pick<PageProps<"/posts/[id]">, "params">) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <article className="space-y-4 rounded-3xl border border-line bg-white p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-primary">
        Post #{post.id} · User {post.userId}
      </p>
      <h1 className="text-3xl font-extrabold capitalize">{post.title}</h1>
      <p className="text-lg leading-relaxed text-muted">{post.body}</p>
    </article>
  );
}

export default function PostPage(props: PageProps<"/posts/[id]">) {
  return (
    <div className="space-y-6">
      <Link href="/posts" className="text-sm font-semibold text-muted hover:text-primary">
        &larr; Back to posts
      </Link>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-line" />}>
        <PostDetails params={props.params} />
      </Suspense>
    </div>
  );
}
