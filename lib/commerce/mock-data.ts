import type { Product } from "./types";

/** Placeholder images — configure `images.remotePatterns` for production hosts. */
export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prd_lin_moss",
    slug: "lined-notebook-moss",
    name: "Lined notebook — Moss",
    description:
      "Smyth-sewn binding, 192 pages of 90gsm cream paper. Built for daily notes and lists.",
    priceCents: 1899,
    currency: "usd",
    images: ["https://picsum.photos/seed/notebook-moss/800/800"],
  },
  {
    id: "prd_mug_stone",
    slug: "ceramic-mug-stone",
    name: "Ceramic mug — Stone",
    description:
      "Dishwasher-safe stoneware with a soft matte glaze. Holds 12 oz comfortably.",
    priceCents: 2400,
    currency: "usd",
    images: ["https://picsum.photos/seed/mug-stone/800/800"],
  },
  {
    id: "prd_tote_canvas",
    slug: "canvas-tote-natural",
    name: "Canvas tote — Natural",
    description:
      "14 oz cotton canvas with reinforced handles. Fits a laptop and a layer.",
    priceCents: 4200,
    currency: "usd",
    images: ["https://picsum.photos/seed/tote-natural/800/800"],
  },
  {
    id: "prd_cap_ocean",
    slug: "six-panel-cap-ocean",
    name: "Six-panel cap — Ocean",
    description:
      "Mid-crown fit with an adjustable brass clasp. Unstructured for easy packing.",
    priceCents: 3200,
    currency: "usd",
    images: ["https://picsum.photos/seed/cap-ocean/800/800"],
  },
  {
    id: "prd_light_desk",
    slug: "led-desk-lamp",
    name: "LED desk lamp",
    description:
      "Warm-to-cool dimming with memory. USB-C power and a weighted base.",
    priceCents: 5900,
    currency: "usd",
    images: ["https://picsum.photos/seed/desk-lamp/800/800"],
  },
  {
    id: "prd_key_ash",
    slug: "wood-tray-ash",
    name: "Catch-all tray — Ash",
    description:
      "Solid ash, oiled finish. Sized for keys, glasses, and pocket clutter.",
    priceCents: 2800,
    currency: "usd",
    images: ["https://picsum.photos/seed/tray-ash/800/800"],
  },
  {
    id: "prd_bottle_steel",
    slug: "insulated-bottle-steel",
    name: "Insulated bottle — Steel",
    description:
      "Double-wall vacuum insulation. 20 oz capacity, leak-proof cap.",
    priceCents: 3600,
    currency: "usd",
    images: ["https://picsum.photos/seed/bottle-steel/800/800"],
  },
  {
    id: "prd_sock_pack",
    slug: "merino-sock-trio",
    name: "Merino sock trio",
    description:
      "Three pairs in complementary neutrals. Temperature-regulating merino blend.",
    priceCents: 4500,
    currency: "usd",
    images: ["https://picsum.photos/seed/socks-merino/800/800"],
  },
];
