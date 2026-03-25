"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { addToCart } from "@/app/actions/cart";
import { Button } from "@/components/ui/button";

type Props = {
  productId: string;
  quantity?: number;
  className?: string;
  label?: string;
};

export function AddToCartButton({
  productId,
  quantity = 1,
  className,
  label = "Add to cart",
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      disabled={pending}
      className={className}
      onClick={() =>
        startTransition(async () => {
          await addToCart(productId, quantity);
          router.refresh();
        })
      }
    >
      {pending ? "Adding…" : label}
    </Button>
  );
}
