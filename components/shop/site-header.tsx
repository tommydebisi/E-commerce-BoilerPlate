import Link from "next/link";
import { cookies } from "next/headers";
import { CART_COOKIE, parseCartCookie } from "@/lib/cart/cookie";

export async function SiteHeader() {
  const jar = await cookies();
  const cart = parseCartCookie(jar.get(CART_COOKIE.name)?.value);
  const count = cart.lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <header className="border-b border-foreground/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Shop
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/products"
            className="text-foreground/70 transition-colors hover:text-foreground"
          >
            All products
          </Link>
          <Link
            href="/cart"
            className="relative text-foreground/70 transition-colors hover:text-foreground"
          >
            Cart
            {count > 0 ? (
              <span className="ml-1.5 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-foreground px-1.5 text-[10px] font-medium text-background">
                {count}
              </span>
            ) : null}
          </Link>
        </nav>
      </div>
    </header>
  );
}
