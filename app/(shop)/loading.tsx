export default function ShopLoading() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="h-8 max-w-md rounded bg-foreground/10" />
      <div className="h-4 max-w-xl rounded bg-foreground/10" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-80 rounded-lg border border-foreground/10 bg-foreground/[0.04]"
          />
        ))}
      </div>
    </div>
  );
}
