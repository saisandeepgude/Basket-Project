interface QuantityControlProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onInputChange: (value: string) => void;
}

export const QuantityControl = ({
  quantity,
  onIncrement,
  onDecrement,
  onInputChange,
}: QuantityControlProps) => {
  return (
    <div className="quantity-control" role="group" aria-label="Quantity selector">
      <input
        className="quantity-input"
        inputMode="numeric"
        pattern="[0-9]*"
        value={quantity}
        min={1}
        max={10}
        onChange={(event) => onInputChange(event.target.value)}
        aria-label="Quantity"
      />
      <button
        type="button"
        className="quantity-button decrement"
        onClick={onDecrement}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
      >
        –
      </button>
      <button
        type="button"
        className="quantity-button increment"
        onClick={onIncrement}
        disabled={quantity >= 10}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
};


