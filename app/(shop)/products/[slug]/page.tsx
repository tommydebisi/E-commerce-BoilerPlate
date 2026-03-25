import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { getCommerceRepository } from "@/lib/commerce/service";
import { formatMoney } from "@/lib/format-money";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getCommerceRepository().getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: product.images[0]
      ? { images: [{ url: product.images[0] }] }
      : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getCommerceRepository().getProductBySlug(slug);
  if (!product) notFound();

  const hero = product.images[0];

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      <div className="relative aspect-square overflow-hidden rounded-xl border border-foreground/10 bg-foreground/[0.02]">
        {hero ? (
          <Image
            src={hero}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        ) : null}
      </div>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{product.name}</h1>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground/90">
            {formatMoney(product.priceCents, product.currency)}
          </p>
        </div>
        <p className="text-foreground/70 leading-relaxed">{product.description}</p>
        <div className="flex flex-wrap gap-3">
          <AddToCartButton productId={product.id} />
        </div>
      </div>
    </div>
  );
}
