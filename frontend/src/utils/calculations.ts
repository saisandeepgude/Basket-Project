import type { BasketItem, BasketTotals } from '../types/basket';

export const clampQuantity = (value: number, min = 1, max = 10): number => {
  if (Number.isNaN(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
};

export const calculateItemCost = (price: number, quantity: number): number =>
  price * quantity;

export const calculateTotals = (items: BasketItem[]): BasketTotals => {
  const subtotal = items.reduce(
    (sum, item) => sum + calculateItemCost(item.price, item.quantity),
    0,
  );
  const vat = Math.round(subtotal * 0.2);
  const total = subtotal + vat;
  return { subtotal, vat, total };
};

