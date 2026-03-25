export default function CartLoading() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="h-8 w-40 rounded bg-foreground/10" />
      <div className="h-48 rounded-lg border border-foreground/10 bg-foreground/[0.04]" />
      <div className="h-12 w-56 rounded bg-foreground/10" />
    </div>
  );
}
