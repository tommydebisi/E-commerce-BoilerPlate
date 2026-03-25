import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { getCommerceRepository } from "@/lib/commerce/service";
import { getServerEnv, isStripeConfigured, resolveAppUrl } from "@/lib/env";

const bodySchema = z.object({
  lines: z.array(
    z.object({
      productId: z.string().min(1),
      quantity: z.number().int().positive(),
    }),
  ),
});

export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      {
        error:
          "Stripe is not configured. Add STRIPE_SECRET_KEY to your environment (see .env.example).",
      },
      { status: 503 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Expected JSON body" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid checkout payload" }, { status: 400 });
  }

  const repo = getCommerceRepository();
  const lines: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

  for (const row of parsed.data.lines) {
    const product = await repo.getProductById(row.productId);
    if (!product) {
      return NextResponse.json(
        { error: `Unknown product: ${row.productId}` },
        { status: 400 },
      );
    }
    lines.push({
      quantity: row.quantity,
      price_data: {
        currency: product.currency,
        unit_amount: product.priceCents,
        product_data: {
          name: product.name,
          description: product.description.slice(0, 500),
          images: product.images.slice(0, 8),
        },
      },
    });
  }

  if (lines.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const { STRIPE_SECRET_KEY } = getServerEnv();
  const stripe = new Stripe(STRIPE_SECRET_KEY!);
  const base = resolveAppUrl();

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lines,
    success_url: `${base}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}/cart`,
  });

  if (!session.url) {
    return NextResponse.json(
      { error: "Could not create Checkout Session" },
      { status: 500 },
    );
  }

  return NextResponse.json({ url: session.url });
}
