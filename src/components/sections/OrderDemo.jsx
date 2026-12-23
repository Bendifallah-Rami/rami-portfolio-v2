import { Check, Minus, Plus } from 'lucide-react';

const PRICE = 900;
const FEE = 350;

const money = (amount) => `${String(amount).replace(/\B(?=(\d{3})+$)/g, ' ')} DA`;

/**
 * A small food order, drawn twice: `front` is the screen a customer uses, `back` is the code
 * behind each of its rows. Rows share one geometry, so the two line up under the hero's seam.
 */
export default function OrderDemo({ side, qty, step, onQty, onOrder }) {
  const front = side === 'front';
  const busy = step >= 0 && step < 4;
  const done = step === 4;
  const total = qty * PRICE + FEE;
  // The back copy is a duplicate: reachable by pointer only.
  const tabIndex = front ? undefined : -1;

  const rows = [
    { label: 'Pizza', value: money(qty * PRICE), note: 'Save the items', code: `insert({ qty: ${qty} })` },
    { label: 'Delivery to Algiers', value: money(FEE), note: 'Find the zone', code: 'zones.fee("algiers")' },
    { label: 'Total', value: money(total), note: 'Add it up', code: 'SUM(price * qty) + fee' },
  ];

  const stepper = (
    <span className="order-stepper">
      <button
        type="button"
        tabIndex={tabIndex}
        aria-label="One pizza less"
        disabled={busy || qty === 1}
        onClick={() => onQty(qty - 1)}
      >
        <Minus aria-hidden="true" />
      </button>
      <span aria-live={front ? 'polite' : undefined}>{qty}</span>
      <button
        type="button"
        tabIndex={tabIndex}
        aria-label="One pizza more"
        disabled={busy || qty === 9}
        onClick={() => onQty(qty + 1)}
      >
        <Plus aria-hidden="true" />
      </button>
    </span>
  );

  return (
    <div
      className="order"
      data-side={side}
      role={front ? 'group' : undefined}
      aria-label={front ? 'Try it: a demo food order' : undefined}
      aria-hidden={front ? undefined : true}
    >
      {rows.map(({ label, value, note, code }, index) => (
        <div
          key={label}
          className="order-row"
          data-state={step === index + 1 ? 'on' : step > index + 1 ? 'done' : undefined}
        >
          {front ? (
            <>
              <span className="order-label">
                {index === 0 && stepper}
                {label}
              </span>
              <span className="order-value">{value}</span>
            </>
          ) : (
            <>
              <span className="order-label">{note}</span>
              <code>{code}</code>
            </>
          )}
        </div>
      ))}

      <button
        type="button"
        className="order-send"
        data-sync="order"
        data-state={step === 0 ? 'on' : done ? 'done' : undefined}
        tabIndex={tabIndex}
        aria-disabled={busy}
        onClick={onOrder}
      >
        {front ? (
          <span className="order-label">
            {done && <Check className="h-5 w-5" aria-hidden="true" />}
            {done ? 'Demo order placed' : busy ? 'Placing order' : 'Place order'}
          </span>
        ) : (
          <>
            <span className="order-label">{done ? 'Answer' : 'Send it'}</span>
            <code>{done ? '201 Created' : 'POST /orders'}</code>
          </>
        )}
      </button>
      {front && (
        <span className="sr-only" role="status">
          {done ? `Demo order placed, total ${money(total)}` : ''}
        </span>
      )}
    </div>
  );
}
