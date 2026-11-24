import { apiUrl } from "@/lib/api";

export async function getProducts() {
  const response = await fetch(apiUrl("/api/products/"));
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}