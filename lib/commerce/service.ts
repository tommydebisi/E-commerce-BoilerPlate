import { MockCommerceRepository } from "./mock-repository";
import type { CommerceRepository } from "./repository";

let repository: CommerceRepository | null = null;

/** Swap `MockCommerceRepository` for an HTTP/CMS implementation as you grow. */
export function getCommerceRepository(): CommerceRepository {
  if (!repository) repository = new MockCommerceRepository();
  return repository;
}
