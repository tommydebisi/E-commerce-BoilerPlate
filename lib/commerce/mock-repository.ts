import { MOCK_PRODUCTS } from "./mock-data";
import type { CommerceRepository } from "./repository";
import type { Product } from "./types";

export class MockCommerceRepository implements CommerceRepository {
  private products: Product[];

  constructor(seed = MOCK_PRODUCTS) {
    this.products = seed;
  }

  async listProducts(): Promise<Product[]> {
    return [...this.products];
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    return this.products.find((p) => p.slug === slug) ?? null;
  }

  async getProductById(id: string): Promise<Product | null> {
    return this.products.find((p) => p.id === id) ?? null;
  }
}
