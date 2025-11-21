import type { BasketTotals as Totals } from '../../types/basket';
import { formatPenceToGBP } from '../../utils/currency';

interface BasketTotalsProps {
  totals: Totals;
}

export const BasketTotals = ({ totals }: BasketTotalsProps) => {
  return (
    <dl className="totals-panel" aria-live="polite">
      <div className="totals-row">
        <dt>Subtotal</dt>
        <dd>{formatPenceToGBP(totals.subtotal)}</dd>
      </div>
      <div className="totals-row">
        <dt>VAT @ 20%</dt>
        <dd>{formatPenceToGBP(totals.vat)}</dd>
      </div>
      <div className="totals-row total">
        <dt>Total</dt>
        <dd>{formatPenceToGBP(totals.total)}</dd>
      </div>
    </dl>
  );
};

