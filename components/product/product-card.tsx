import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/commerce/types";
import { formatMoney } from "@/lib/format-money";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";

type Props = { product: Product };

export function ProductCard({ product }: Props) {
  const src = product.images[0];
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-foreground/10 bg-background shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/products/${product.slug}`} className="relative block aspect-square">
        {src ? (
          <Image
            src={src}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-foreground/5 text-sm text-foreground/40">
            No image
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="font-medium text-foreground hover:underline"
          >
            {product.name}
          </Link>
          <p className="mt-1 line-clamp-2 text-sm text-foreground/60">
            {product.description}
          </p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold tabular-nums">
            {formatMoney(product.priceCents, product.currency)}
          </span>
          <div className="flex gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center justify-center rounded-md border border-foreground/20 bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View
            </Link>
            <AddToCartButton productId={product.id} className="!px-3 !py-1.5 text-xs" />
          </div>
        </div>
      </div>
    </article>
  );
}
