import type { Product } from "@/lib/commerce/types";
import { ProductCard } from "@/components/product/product-card";

type Props = { products: Product[] };

export function ProductGrid({ products }: Props) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
