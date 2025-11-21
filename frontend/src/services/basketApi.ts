import type { BasketProduct } from '../types/basket';

const API_URL = 'http://localhost:3000/api/basket';

export async function fetchBasket(): Promise<BasketProduct[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Failed to load basket');
  }

  return response.json();
}

