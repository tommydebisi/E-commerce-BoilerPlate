import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  removeCartLineFromForm,
  updateCartLineFromForm,
} from "@/app/actions/cart";
import { CheckoutButton } from "@/components/cart/checkout-button";
import { Button } from "@/components/ui/button";
import { parseCartCookie, CART_COOKIE } from "@/lib/cart/cookie";
import { resolveCartProducts, subtotalCents } from "@/lib/commerce/cart";
import { getCommerceRepository } from "@/lib/commerce/service";
import { isStripeConfigured } from "@/lib/env";
import { formatMoney } from "@/lib/format-money";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your cart and proceed to checkout.",
};

export default async function CartPage() {
  const jar = await cookies();
  const cart = parseCartCookie(jar.get(CART_COOKIE.name)?.value);
  const repo = getCommerceRepository();
  const products = await repo.listProducts();
  const byId = new Map(products.map((p) => [p.id, p] as const));
  const resolved = resolveCartProducts(cart.lines, byId);
  const subtotal = subtotalCents(cart.lines, byId);
  const currency = resolved[0]?.product.currency ?? "usd";
  const stripeConfigured = isStripeConfigured();

  if (resolved.length === 0) {
    return (
      <div className="space-y-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Your cart</h1>
        <p className="text-foreground/65">Nothing here yet.</p>
        <Link
          href="/products"
          className="inline-flex text-sm font-medium text-foreground underline"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-semibold tracking-tight">Your cart</h1>

      <ul className="divide-y divide-foreground/10 border border-foreground/10 rounded-lg">
        {resolved.map(({ line, product }) => {
          const img = product.images[0];
          return (
            <li
              key={product.id}
              className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border border-foreground/10"
              >
                {img ? (
                  <Image src={img} alt="" fill className="object-cover" sizes="96px" />
                ) : null}
              </Link>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/products/${product.slug}`}
                  className="font-medium hover:underline"
                >
                  {product.name}
                </Link>
                <p className="mt-1 text-sm tabular-nums text-foreground/70">
                  {formatMoney(product.priceCents, product.currency)} each
                </p>
              </div>
              <form action={updateCartLineFromForm} className="flex items-center gap-2">
                <input type="hidden" name="productId" value={product.id} />
                <label className="sr-only" htmlFor={`qty-${product.id}`}>
                  Quantity for {product.name}
                </label>
                <input
                  id={`qty-${product.id}`}
                  name="quantity"
                  type="number"
                  min={1}
                  defaultValue={line.quantity}
                  className="w-20 rounded-md border border-foreground/15 bg-background px-2 py-1.5 text-sm"
                />
                <Button type="submit" variant="secondary" className="text-xs">
                  Update
                </Button>
              </form>
              <form action={removeCartLineFromForm}>
                <input type="hidden" name="productId" value={product.id} />
                <Button type="submit" variant="ghost" className="text-xs text-red-600 dark:text-red-400">
                  Remove
                </Button>
              </form>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col gap-4 border-t border-foreground/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-foreground/60">Subtotal</p>
          <p className="text-xl font-semibold tabular-nums">
            {formatMoney(subtotal, currency)}
          </p>
        </div>
        <CheckoutButton lines={cart.lines} stripeConfigured={stripeConfigured} />
      </div>
    </div>
  );
}
