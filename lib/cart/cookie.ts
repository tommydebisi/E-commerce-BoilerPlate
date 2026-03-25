import type { CartState } from "@/lib/commerce/types";

export const CART_COOKIE_NAME = "shop_cart";

export const CART_COOKIE = {
  name: CART_COOKIE_NAME,
  maxAge: 60 * 60 * 24 * 30,
  httpOnly: true as const,
  sameSite: "lax" as const,
  path: "/",
};

export function serializeCart(state: CartState): string {
  return JSON.stringify({ v: 1, lines: state.lines });
}

export function parseCartCookie(raw: string | undefined): CartState {
  if (!raw?.trim()) return { lines: [] };
  try {
    const data = JSON.parse(raw) as { v?: number; lines?: unknown };
    if (!Array.isArray(data.lines)) return { lines: [] };
    const lines = data.lines
      .map((row) => {
        if (
          row &&
          typeof row === "object" &&
          "productId" in row &&
          "quantity" in row &&
          typeof (row as { productId: unknown }).productId === "string" &&
          typeof (row as { quantity: unknown }).quantity === "number"
        ) {
          const q = Math.floor((row as { quantity: number }).quantity);
          if (q <= 0) return null;
          return {
            productId: (row as { productId: string }).productId,
            quantity: q,
          };
        }
        return null;
      })
      .filter(Boolean) as CartState["lines"];
    return { lines };
  } catch {
    return { lines: [] };
  }
}
