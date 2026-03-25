export default function ProductLoading() {
  return (
    <div className="grid animate-pulse gap-10 lg:grid-cols-2">
      <div className="aspect-square rounded-xl border border-foreground/10 bg-foreground/[0.04]" />
      <div className="space-y-4 pt-4">
        <div className="h-10 w-3/4 rounded bg-foreground/10" />
        <div className="h-8 w-28 rounded bg-foreground/10" />
        <div className="h-24 rounded bg-foreground/10" />
        <div className="h-10 w-40 rounded bg-foreground/10" />
      </div>
    </div>
  );
}
