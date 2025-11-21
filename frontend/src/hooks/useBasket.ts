import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchBasket } from '../services/basketApi';
import type { BasketItem, BasketTotals } from '../types/basket';
import { calculateTotals, clampQuantity } from '../utils/calculations';

type BasketStatus = 'idle' | 'loading' | 'ready' | 'error';

interface UseBasketResult {
  items: BasketItem[];
  totals: BasketTotals;
  status: BasketStatus;
  error: string | null;
  canCheckout: boolean;
  submitting: boolean;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  setQuantity: (id: string, value: string) => void;
  deleteItem: (id: string) => void;
  submitOrder: () => Promise<void>;
  refetch: () => Promise<void>;
}

export function useBasket(): UseBasketResult {
  const [items, setItems] = useState<BasketItem[]>([]);
  const [status, setStatus] = useState<BasketStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadBasket = useCallback(async () => {
    setStatus('loading');
    setError(null);
    try {
      const basket = await fetchBasket();
      // Sort items: Apple first, then Banana
      const sortedBasket = [...basket].sort((a, b) => {
        if (a.product === 'Apple') return -1;
        if (b.product === 'Apple') return 1;
        if (a.product === 'Banana') return -1;
        if (b.product === 'Banana') return 1;
        return 0;
      });
      setItems(
        sortedBasket.map((item, index) => ({
          ...item,
          id: `${item.product}-${index}`,
        })),
      );
      setStatus('ready');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    void loadBasket();
  }, [loadBasket]);

  const updateQuantity = useCallback((id: string, nextQuantity: number) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: clampQuantity(nextQuantity) } : item,
      ),
    );
  }, []);

  const increment = useCallback(
    (id: string) => {
      const item = items.find((entry) => entry.id === id);
      if (!item) return;
      updateQuantity(id, item.quantity + 1);
    },
    [items, updateQuantity],
  );

  const decrement = useCallback(
    (id: string) => {
      const item = items.find((entry) => entry.id === id);
      if (!item) return;
      updateQuantity(id, item.quantity - 1);
    },
    [items, updateQuantity],
  );

  const setQuantity = useCallback(
    (id: string, value: string) => {
      if (!value.trim()) {
        return;
      }
      const parsed = Number(value);
      if (Number.isNaN(parsed)) {
        return;
      }
      updateQuantity(id, parsed);
    },
    [updateQuantity],
  );

  const deleteItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const totals = useMemo(() => calculateTotals(items), [items]);

  const canCheckout = items.length > 0 && status === 'ready' && !submitting;

  const submitOrder = useCallback(async () => {
    if (!items.length || submitting) return;

    setSubmitting(true);
    try {
      const payload = {
        products: items.map((item) => ({
          product: item.product,
          unitPrice: item.price,
          quantity: item.quantity,
          cost: item.price * item.quantity,
        })),
        totals,
        createdAt: new Date().toISOString(),
      };

      await fetch('', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      alert('Order submitted!');
    } catch (err) {
      console.error('Failed to submit order', err);
      alert('Something went wrong while submitting the order.');
    } finally {
      setSubmitting(false);
    }
  }, [items, submitting, totals]);

  return {
    items,
    totals,
    status,
    error,
    canCheckout,
    submitting,
    increment,
    decrement,
    setQuantity,
    deleteItem,
    submitOrder,
    refetch: loadBasket,
  };
}

