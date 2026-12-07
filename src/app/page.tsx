import Image from "next/image";
import Link from "next/link";
import hero from "@/assets/hero.png";

const features = [
  {
    title: "Redux Toolkit state",
    text: "Tasks live in a typed slice, so they survive navigating between pages.",
  },
  {
    title: "Cached data fetching",
    text: "Posts are fetched on the server with \"use cache\" and served from the prerendered page.",
  },
  {
    title: "Optimised images and fonts",
    text: "next/image and next/font size and self-host assets with SEO abilities",
  },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">
            Week 14 mini project
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            Plan your tasks. Read while you work.
          </h1>
          <p className="text-lg text-muted">
            TaskFlow is a typed Next.js 16 app that combines a Redux Toolkit task tracker with a
            posts reader.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/tasks"
              className="rounded-xl bg-primary px-6 py-3 font-bold text-white hover:bg-primary-dark"
            >
              Open tasks
            </Link>
            <Link
              href="/posts"
              className="rounded-xl border border-line bg-white px-6 py-3 font-bold hover:border-primary"
            >
              Browse posts
            </Link>
            <Link
              href="/postquery"
              className="rounded-xl border border-line bg-white px-6 py-3 font-bold hover:border-primary"
            >
              Get posts
            </Link>
          </div>
        </div>

        
        <Image
          src={hero}
          alt="A task list with two items ticked off"
          preload
          placeholder="blur"
          sizes="(min-width: 768px) 480px, 100vw"
          className="h-auto w-full rounded-3xl shadow-lg"
        />
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-2xl border border-line bg-white p-6">
            <h2 className="mb-2 font-bold">{f.title}</h2>
            <p className="text-sm text-muted">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
