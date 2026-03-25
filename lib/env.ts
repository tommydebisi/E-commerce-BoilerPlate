import { z } from "zod";

const envSchema = z.object({
  STRIPE_SECRET_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_APP_URL: z
    .union([z.string().url(), z.literal("")])
    .optional()
    .transform((v) => (v === "" || !v ? undefined : v)),
});

export function getServerEnv() {
  return envSchema.parse({
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });
}

export function resolveAppUrl(): string {
  const { NEXT_PUBLIC_APP_URL } = getServerEnv();
  if (NEXT_PUBLIC_APP_URL) return NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    return (vercel.startsWith("http") ? vercel : `https://${vercel}`).replace(
      /\/$/,
      "",
    );
  }
  return "http://localhost:3000";
}

export function isStripeConfigured(): boolean {
  return Boolean(getServerEnv().STRIPE_SECRET_KEY);
}
