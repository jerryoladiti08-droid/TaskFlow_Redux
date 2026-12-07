
export default function Loading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading posts">
      <div className="h-9 w-40 animate-pulse rounded-lg bg-line" />
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-36 animate-pulse rounded-2xl bg-line" />
        ))}
      </div>
    </div>
  );
}
