import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-md space-y-4 py-16 text-center">
      <h1 className="text-xl font-semibold">Product not found</h1>
      <p className="text-sm text-foreground/65">
        That slug does not match anything in the catalog.
      </p>
      <Link href="/products" className="inline-block text-sm font-medium underline">
        Back to products
      </Link>
    </div>
  );
}
