import Link from "next/link";
import { ProductGrid } from "@/components/product/product-grid";
import { getCommerceRepository } from "@/lib/commerce/service";

export default async function HomePage() {
  const products = await getCommerceRepository().listProducts();

  return (
    <div className="space-y-10">
      <section className="max-w-2xl space-y-4">
        <p className="text-xs font-medium uppercase tracking-widest text-foreground/50">
          Next.js commerce boilerplate
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          A small storefront with swappable data and Stripe Checkout.
        </h1>
        <p className="text-foreground/70">
          Browse the mock catalog, persist a cart via httpOnly cookie, and replace{" "}
          <code className="rounded bg-foreground/10 px-1 text-sm">
            MockCommerceRepository
          </code>{" "}
          when you connect a real backend.
        </p>
        <Link
          href="/products"
          className="inline-block text-sm font-medium text-foreground underline-offset-4 hover:underline"
        >
          View all products →
        </Link>
      </section>
      <section className="space-y-4">
        <h2 className="text-lg font-medium">Featured</h2>
        <ProductGrid products={products.slice(0, 6)} />
      </section>
    </div>
  );
}
