export const DISCOUNT_THRESHOLD = 999;
export const DISCOUNT_RATE = 0.1;
export const FREE_DELIVERY_THRESHOLD = 499;
export const DELIVERY_CHARGE = 49;
export const MAX_QUANTITY_PER_BOOK = 10;

/**
 * Works out the bill for a list of { price, quantity } items.
 * Discount and delivery rules are kept here so the cart, checkout
 * and order pages always agree on the numbers.
 */
export function calculateTotals(items) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal >= DISCOUNT_THRESHOLD ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;

  return {
    itemCount,
    subtotal,
    discount,
    delivery,
    total: subtotal - discount + delivery,
  };
}

export const getDiscountPercent = (price, originalPrice) =>
  originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
