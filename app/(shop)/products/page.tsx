import type { Metadata } from "next";
import { ProductGrid } from "@/components/product/product-grid";
import { getCommerceRepository } from "@/lib/commerce/service";

export const metadata: Metadata = {
  title: "All products",
  description: "Browse every item in the demo catalog.",
};

export default async function ProductsPage() {
  const products = await getCommerceRepository().listProducts();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">All products</h1>
        <p className="mt-1 text-sm text-foreground/60">
          {products.length} items — server-rendered from the repository layer.
        </p>
      </header>
      <ProductGrid products={products} />
    </div>
  );
}
