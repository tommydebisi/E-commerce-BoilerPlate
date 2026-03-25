"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { mergeLine, setLineQuantity } from "@/lib/commerce/cart";
import {
  parseCartCookie,
  serializeCart,
  CART_COOKIE,
  CART_COOKIE_NAME,
} from "@/lib/cart/cookie";
import type { CartState } from "@/lib/commerce/types";

async function readWriteCart(mutate: (prev: CartState) => CartState) {
  const jar = await cookies();
  const prev = parseCartCookie(jar.get(CART_COOKIE_NAME)?.value);
  const next = mutate(prev);
  jar.set(CART_COOKIE_NAME, serializeCart(next), {
    maxAge: CART_COOKIE.maxAge,
    httpOnly: CART_COOKIE.httpOnly,
    sameSite: CART_COOKIE.sameSite,
    path: CART_COOKIE.path,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function addToCart(productId: string, quantity = 1) {
  await readWriteCart((prev) => ({
    lines: mergeLine(prev.lines, productId, quantity),
  }));
  revalidatePath("/", "layout");
  revalidatePath("/cart");
  revalidatePath("/products");
}

export async function updateCartLine(productId: string, quantity: number) {
  await readWriteCart((prev) => ({
    lines: setLineQuantity(prev.lines, productId, quantity),
  }));
  revalidatePath("/", "layout");
  revalidatePath("/cart");
}

export async function removeCartLine(productId: string) {
  await updateCartLine(productId, 0);
}

export async function clearCart() {
  await readWriteCart(() => ({ lines: [] }));
  revalidatePath("/", "layout");
  revalidatePath("/cart");
}

export async function updateCartLineFromForm(formData: FormData) {
  const productId = String(formData.get("productId") ?? "").trim();
  const quantity = Number(formData.get("quantity"));
  if (!productId || !Number.isFinite(quantity)) return;
  await updateCartLine(productId, Math.max(0, Math.floor(quantity)));
}

export async function removeCartLineFromForm(formData: FormData) {
  const productId = String(formData.get("productId") ?? "").trim();
  if (!productId) return;
  await removeCartLine(productId);
}
