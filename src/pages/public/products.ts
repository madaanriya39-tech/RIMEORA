import { publicAssetUrl } from "@/lib/api";

export const products = [
  {
    id: 1,
    name: "Green Snake Watch",
    price: 799,
    originalPrice: 1500,
    image: "/products/green-snake-watch.png",
    badge: "NEW",
    category: "WATCHES",
  },
  {
    id: 2,
    name: "Pink Tulip Handchain Bracelet",
    price: 329,
    originalPrice: 500,
    image: "/products/pink-tulip_handchain-bracelet.png",
    badge: "NEW",
    category: "BRACELETS",
  },
  {
    id: 3,
    name: "Textured Gold Hand Cuff",
    price: 279,
    originalPrice: 400,
    image: "/products/textured-gold-hand-cuff.png",
    badge: "NEW",
    category: "BRACELETS",
  },
{
  id: 4,
  name: "White Snake Watch",
  price: 799,
  originalPrice: 1500,
  image: "/products/white-snake-watch.png",
  badge: "NEW",
  category: "WATCHES",
},
{
  id: 5,
  name: "Heart Pendant Necklace",
  price: 249,
  originalPrice: 499,
  image: "/products/heart-pendant-necklace.png",
  badge: "NEW",
  category: "NECKLACES",
},{
    id: 13,
    name: "Baguette Tennis Bracelet",
    price: 299,
    originalPrice: 699,
    isNew: true,
    isBest: false,
   category: "BRACELETS",
image: "/products/baguette-tennis-bracelet.png",
  },

  {
    id: 14,
    name: "Classic Tennis Bracelet",
    price: 299,
    originalPrice: 499,
    cat: "bracelets",
    isNew: true,
    isBest: true,
    image: "/products/classic-tennis-bracelet.png",
  },

  {
    id: 15,
    name: "Gold Flower Handcuff Bracelet",
    price: 299,
    originalPrice: 500,
    cat: "bracelets",
    isNew: true,
    isBest: false,
    image: "/products/gold-flower-handcuff-bracelet.png",
  },

  {
    id: 16,
    name: "Purple Tulip Handchain Bracelet",
    price: 329,
    originalPrice: 500,
    cat: "bracelets",
    isNew: true,
    isBest: false,
    image: "/products/purple-tulip-handchain-bracelet.png",
  },

  {
    id: 17,
    name: "White Tulip Handchain Bracelet",
    price: 329,
    originalPrice: 500,
    cat: "bracelets",
    isNew: true,
    isBest: false,
    image: "/products/white-tulip-handchain-bracelet.png",
  },

  {
    id: 18,
    name: "Red Tulip Handchain Bracelet",
    price: 329,
    originalPrice: 500,
    cat: "bracelets",
    isNew: true,
    isBest: false,
    image: "/products/red-tulip-handchain-bracelet.png",
  },

  {
    id: 20,
    name: "Yellow Tulip Handchain Bracelet",
    price: 329,
    originalPrice: 500,
    cat: "bracelets",
    isNew: true,
    isBest: false,
    image: "/products/yellow-tulip-handchain-bracelet.png",
  },{
  id: 21,
  name: "Snake Chain Green Necklace",
  price: 329,
  originalPrice: 599,
  image: "/products/green-snake-chain-necklace.png",
  badge: "NEW",
  category: "NECKLACES",
},]

export interface PublicProduct {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  original_price?: number;
  image: string;
  category: string;
  cat: string;
  badge: string;
  isNew: boolean;
  isBest: boolean;
  stock: number;
  description: string;
}

export function getPublicProducts(): PublicProduct[] {
  return products.map((product) => {
    const category = "category" in product
      ? product.category
      : "cat" in product
        ? product.cat
        : "";
    const normalizedCategory = category ?? "";
    const badge = ("badge" in product ? product.badge : "") ?? "";

    return {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      originalPrice:
        "originalPrice" in product ? Number(product.originalPrice) : undefined,
      original_price:
        "originalPrice" in product ? Number(product.originalPrice) : undefined,
      image: publicAssetUrl(product.image),
      category: normalizedCategory,
      cat: normalizedCategory.toLowerCase(),
      badge,
      isNew: ("isNew" in product && Boolean(product.isNew)) || badge === "NEW",
      isBest: "isBest" in product && Boolean(product.isBest),
      stock: 0,
      description: "description" in product ? String(product.description) : "",
    };
  });
}