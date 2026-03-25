import { NextResponse } from "next/server";

/**
 * Webhook stub: verify `stripe-signature` with `STRIPE_WEBHOOK_SECRET` when you go live.
 * Register the endpoint in the Stripe Dashboard and persist PaymentIntent metadata to your DB.
 */
export async function POST() {
  return NextResponse.json(
    { received: true, message: "Stub — implement signature verification" },
    { status: 200 },
  );
}
