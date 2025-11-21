export interface BasketProduct {
  product: string;
  price: number; // price in pence
  quantity: number;
}

export interface BasketItem extends BasketProduct {
  id: string;
}

export interface BasketTotals {
  subtotal: number;
  vat: number;
  total: number;
}


