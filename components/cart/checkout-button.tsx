"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CartLine } from "@/lib/commerce/types";
import { Button } from "@/components/ui/button";

type Props = {
  lines: CartLine[];
  stripeConfigured: boolean;
};

export function CheckoutButton({ lines, stripeConfigured }: Props) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onCheckout() {
    setError(null);
    if (lines.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    if (!stripeConfigured) {
      setError(
        "Checkout is disabled until you set STRIPE_SECRET_KEY (see .env.example).",
      );
      return;
    }
    setPending(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok) {
        setError(data.error ?? "Checkout failed.");
        return;
      }
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setError("No redirect URL returned.");
    } catch {
      setError("Network error. Try again.");
    } finally {
      setPending(false);
      router.refresh();
    }
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        className="w-full sm:w-auto"
        disabled={pending || lines.length === 0}
        onClick={() => void onCheckout()}
      >
        {pending ? "Redirecting…" : "Checkout with Stripe"}
      </Button>
      {!stripeConfigured ? (
        <p className="max-w-md text-xs text-foreground/55">
          Add your Stripe secret key to <code className="rounded bg-foreground/10 px-1">.env</code>{" "}
          and restart the dev server. Use test mode keys while developing.
        </p>
      ) : null}
      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
