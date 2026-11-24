export function getCouponEligibleSubtotal(
  items: { name: string; price: number; qty: number }[],
): number {
  return items.reduce((subtotal, item) => {
    const productName = item.name.toLowerCase().replace(/[^a-z]/g, "");
    const isMysteryJar =
      productName.includes("mystery") && productName.includes("jar");

    return subtotal + (isMysteryJar ? 0 : item.price * item.qty);
  }, 0);
}
