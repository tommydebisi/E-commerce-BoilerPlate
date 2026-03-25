import Link from "next/link";
import { clearCart } from "@/app/actions/cart";

type Props = { searchParams: Promise<{ session_id?: string }> };

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const { session_id: sessionId } = await searchParams;
  if (sessionId) {
    await clearCart();
  }

  return (
    <div className="mx-auto max-w-lg space-y-6 py-16 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Thank you</h1>
      <p className="text-sm text-foreground/65">
        {sessionId
          ? "Your Checkout Session completed. We cleared your cart on this device."
          : "If you have just paid, your session is being finalized."}
      </p>
      <Link
        href="/products"
        className="inline-block text-sm font-medium text-foreground underline"
      >
        Continue shopping
      </Link>
    </div>
  );
}
