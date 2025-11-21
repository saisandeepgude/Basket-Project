import type { BasketItem } from '../../types/basket';
import { formatPenceToGBP } from '../../utils/currency';
import { QuantityControl } from './QuantityControl';

interface BasketTableProps {
  items: BasketItem[];
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onQuantityChange: (id: string, value: string) => void;
  onDelete: (id: string) => void;
}

export const BasketTable = ({
  items,
  onIncrement,
  onDecrement,
  onQuantityChange,
  onDelete,
}: BasketTableProps) => {
  return (
    <div className="table-wrapper">
      <table className="basket-table" role="grid">
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">Price</th>
            <th scope="col">Quantity</th>
            <th scope="col">Cost</th>
            <th scope="col" aria-label="Delete action" />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <div className="product-name">{item.product}</div>
              </td>
              <td className="unit-price">{formatPenceToGBP(item.price)}</td>
              <td>
                <QuantityControl
                  quantity={item.quantity}
                  onIncrement={() => onIncrement(item.id)}
                  onDecrement={() => onDecrement(item.id)}
                  onInputChange={(value) => onQuantityChange(item.id, value)}
                />
              </td>
              <td className="item-cost">
                {formatPenceToGBP(item.price * item.quantity)}
              </td>
              <td>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => onDelete(item.id)}
                  aria-label={`Remove ${item.product}`}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

