import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">404</p>
      <h1 className="mb-4 text-3xl font-extrabold">Page not found</h1>
      <p className="mb-8 text-muted">The page or post you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="rounded-xl bg-primary px-6 py-3 font-bold text-white hover:bg-primary-dark">
        Back home
      </Link>
    </div>
  );
}
