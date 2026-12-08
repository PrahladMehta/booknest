import { formatPrice, pluralize } from '../utils/format';
import { DISCOUNT_RATE, DISCOUNT_THRESHOLD, FREE_DELIVERY_THRESHOLD } from '../utils/pricing';
import BookCover from './BookCover';

/** Bill breakdown used by the cart, checkout, confirmation and order details. */
export default function CartSummary({ totals, items, title = 'Order Summary', showHints = true, children }) {
  const { itemCount, subtotal, discount, delivery, total } = totals;
  const amountToDiscount = DISCOUNT_THRESHOLD - subtotal;
  const amountToFreeDelivery = FREE_DELIVERY_THRESHOLD - subtotal;

  return (
    <aside className="summary-card">
      <h2 className="summary-card__title">{title}</h2>

      {items && (
        <ul className="summary-items">
          {items.map((item) => (
            <li key={item.bookId} className="summary-item">
              <BookCover book={item} size="xs" />
              <div className="summary-item__info">
                <p className="summary-item__title">{item.title}</p>
                <p className="summary-item__meta">
                  Qty {item.quantity} × {formatPrice(item.price)}
                </p>
              </div>
              <span className="summary-item__total">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="summary-rows">
        <div>
          <dt>Subtotal ({pluralize(itemCount, 'item')})</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div>
          <dt>Discount</dt>
          <dd className={discount > 0 ? 'text-success' : ''}>{discount > 0 ? `− ${formatPrice(discount)}` : formatPrice(0)}</dd>
        </div>
        <div>
          <dt>Delivery charges</dt>
          <dd>{delivery === 0 ? <span className="text-success">FREE</span> : formatPrice(delivery)}</dd>
        </div>
        <div className="summary-rows__total">
          <dt>Total amount</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      {discount > 0 && <p className="summary-note summary-note--success">You save {formatPrice(discount)} on this order</p>}
      {showHints && subtotal > 0 && amountToDiscount > 0 && (
        <p className="summary-note">
          Add {formatPrice(amountToDiscount)} more to get {DISCOUNT_RATE * 100}% off
        </p>
      )}
      {showHints && subtotal > 0 && amountToFreeDelivery > 0 && (
        <p className="summary-note">Add {formatPrice(amountToFreeDelivery)} more for free delivery</p>
      )}

      {children}
    </aside>
  );
}
