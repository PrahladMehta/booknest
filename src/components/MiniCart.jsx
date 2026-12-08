import { Link } from 'react-router-dom';
import { formatPrice, pluralize } from '../utils/format';
import BookCover from './BookCover';

const PREVIEW_LIMIT = 3;

export default function MiniCart({ lineItems, totals, onNavigate }) {
  if (lineItems.length === 0) {
    return (
      <div className="dropdown-panel dropdown-panel--right mini-cart">
        <p className="mini-cart__empty">Your cart is empty.</p>
        <Link to="/books" className="btn btn--primary btn--sm btn--block" onClick={onNavigate}>
          Browse Books
        </Link>
      </div>
    );
  }

  const hiddenCount = lineItems.length - PREVIEW_LIMIT;

  return (
    <div className="dropdown-panel dropdown-panel--right mini-cart">
      <p className="mini-cart__heading">{pluralize(totals.itemCount, 'item')} in your cart</p>
      <ul className="mini-cart__list">
        {lineItems.slice(0, PREVIEW_LIMIT).map((item) => (
          <li key={item.bookId}>
            <BookCover book={item} size="xs" />
            <div>
              <p className="mini-cart__title">{item.title}</p>
              <p className="mini-cart__meta">
                {item.quantity} × {formatPrice(item.price)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && <p className="mini-cart__more">+ {pluralize(hiddenCount, 'more book')}</p>}
      <div className="mini-cart__total">
        <span>Total</span>
        <strong>{formatPrice(totals.total)}</strong>
      </div>
      <div className="mini-cart__actions">
        <Link to="/cart" className="btn btn--outline btn--sm" onClick={onNavigate}>
          View Cart
        </Link>
        <Link to="/checkout" className="btn btn--primary btn--sm" onClick={onNavigate}>
          Checkout
        </Link>
      </div>
    </div>
  );
}
