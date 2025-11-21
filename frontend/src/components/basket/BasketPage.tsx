import { useBasket } from '../../hooks/useBasket';
import { BasketTable } from './BasketTable';
import { EmptyState } from './EmptyState';
import { BasketTotals } from './BasketTotals';

export const BasketPage = () => {
  const {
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
  } = useBasket();

  const renderOrderContent = () => {
    if (status === 'loading' || status === 'idle') {
      return <p className="status">Loading your basket…</p>;
    }

    if (status === 'error') {
      return (
        <div className="status error">
          {error ?? 'Something went wrong. Please try again.'}
        </div>
      );
    }

    if (!items.length) {
      return <EmptyState />;
    }

    return (
      <BasketTable
        items={items}
        onIncrement={increment}
        onDecrement={decrement}
        onQuantityChange={setQuantity}
        onDelete={deleteItem}
      />
    );
  };

  const showTotals = status === 'ready';

  return (
    <div className="basket-page">
      <h1 className="basket-title">Review Your Order &amp; Complete Checkout</h1>

      <div className="order-section">
        <div className="order-heading">Review Your Order</div>
        {renderOrderContent()}
      </div>

      {showTotals && (
        <div className="totals-container">
          <BasketTotals totals={totals} />
        </div>
      )}

      <div className="basket-actions">
        <button
          className="buy-button"
          disabled={!canCheckout}
          onClick={() => {
            void submitOrder();
          }}
        >
          {submitting ? 'Submitting…' : 'Buy Now'}
        </button>
      </div>
    </div>
  );
};

