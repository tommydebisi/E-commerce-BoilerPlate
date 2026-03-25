export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Amount in smallest currency unit (e.g. cents). */
  priceCents: number;
  currency: string;
  images: string[];
};

export type CartLine = {
  productId: string;
  quantity: number;
};

export type CartState = {
  lines: CartLine[];
};
