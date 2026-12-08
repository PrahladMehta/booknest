import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BookCover from '../components/BookCover';
import Breadcrumbs from '../components/Breadcrumbs';
import CartSummary from '../components/CartSummary';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import Price from '../components/Price';
import QuantitySelector from '../components/QuantitySelector';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, pluralize } from '../utils/format';

export default function Cart() {
  const { lineItems, totals, updateQuantity, removeFromCart, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [confirmingClear, setConfirmingClear] = useState(false);

  if (lineItems.length === 0) {
    return (
      <div className="container page">
        <EmptyState
          icon="cart"
          title="Your cart is empty"
          message="Looks like you haven't added any books yet."
          action={
            <Link to="/books" className="btn btn--primary">
              Browse Books
            </Link>
          }
        />
      </div>
    );
  }

  const handleRemove = (item) => {
    removeFromCart(item.bookId);
    showToast(`Removed "${item.title}" from your cart`);
  };

  const handleClearCart = () => {
    clearCart();
    setConfirmingClear(false);
    showToast('Your cart has been cleared');
  };

  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />

      <div className="two-column">
        <section className="panel">
          <div className="panel__header">
            <h1 className="page-title">
              My Cart <span className="muted">({pluralize(totals.itemCount, 'item')})</span>
            </h1>
            {confirmingClear ? (
              <div className="confirm-inline">
                <span>Remove all books?</span>
                <button type="button" className="btn btn--danger btn--sm" onClick={handleClearCart}>
                  Yes, clear
                </button>
                <button type="button" className="btn btn--outline btn--sm" onClick={() => setConfirmingClear(false)}>
                  Cancel
                </button>
              </div>
            ) : (
              <button type="button" className="link-btn link-btn--danger" onClick={() => setConfirmingClear(true)}>
                <Icon name="trash" size={16} />
                Clear cart
              </button>
            )}
          </div>

          <ul className="cart-list">
            {lineItems.map((item) => (
              <li key={item.bookId} className="cart-item">
                <Link to={`/books/${item.bookId}`} className="cart-item__cover" aria-label={`View ${item.title}`}>
                  <BookCover book={item} size="sm" />
                </Link>
                <div className="cart-item__info">
                  <Link to={`/books/${item.bookId}`} className="cart-item__title">
                    {item.title}
                  </Link>
                  <p className="cart-item__author">{item.author}</p>
                  <Price price={item.price} originalPrice={item.originalPrice} size="sm" />
                </div>
                <div className="cart-item__qty">
                  <QuantitySelector
                    value={item.quantity}
                    onChange={(quantity) => updateQuantity(item.bookId, quantity)}
                    size="sm"
                    label={`Quantity of ${item.title}`}
                  />
                </div>
                <p className="cart-item__total">{formatPrice(item.price * item.quantity)}</p>
                <button
                  type="button"
                  className="icon-btn icon-btn--danger"
                  onClick={() => handleRemove(item)}
                  aria-label={`Remove ${item.title} from cart`}
                >
                  <Icon name="trash" size={18} />
                </button>
              </li>
            ))}
          </ul>

          <Link to="/books" className="link-arrow link-arrow--back">
            <Icon name="chevronLeft" size={16} />
            Continue Shopping
          </Link>
        </section>

        <CartSummary totals={totals}>
          <button type="button" className="btn btn--primary btn--block btn--lg" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
          <p className="summary-secure">
            <Icon name="shield" size={14} /> Safe and secure checkout
          </p>
        </CartSummary>
      </div>
    </div>
  );
}
