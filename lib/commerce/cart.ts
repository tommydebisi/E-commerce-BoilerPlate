import type { CartLine, CartState, Product } from "./types";

export const emptyCart = (): CartState => ({ lines: [] });

export function mergeLine(
  lines: CartLine[],
  productId: string,
  delta: number,
): CartLine[] {
  const idx = lines.findIndex((l) => l.productId === productId);
  if (idx === -1) {
    if (delta <= 0) return lines;
    return [...lines, { productId, quantity: delta }];
  }
  const nextQty = lines[idx].quantity + delta;
  const without = lines.filter((_, i) => i !== idx);
  if (nextQty <= 0) return without;
  return [...without, { productId, quantity: nextQty }];
}

export function setLineQuantity(
  lines: CartLine[],
  productId: string,
  quantity: number,
): CartLine[] {
  if (quantity <= 0) return lines.filter((l) => l.productId !== productId);
  const others = lines.filter((l) => l.productId !== productId);
  return [...others, { productId, quantity }];
}

export function subtotalCents(
  lines: CartLine[],
  products: Map<string, Product>,
): number {
  let sum = 0;
  for (const line of lines) {
    const p = products.get(line.productId);
    if (!p) continue;
    sum += p.priceCents * line.quantity;
  }
  return sum;
}

export function resolveCartProducts(
  lines: CartLine[],
  products: Map<string, Product>,
): Array<{ line: CartLine; product: Product }> {
  const out: Array<{ line: CartLine; product: Product }> = [];
  for (const line of lines) {
    const product = products.get(line.productId);
    if (product) out.push({ line, product });
  }
  return out;
}
