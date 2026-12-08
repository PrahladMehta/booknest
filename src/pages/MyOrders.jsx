import { useState } from 'react';
import { Link } from 'react-router-dom';
import AccountSidebar from '../components/AccountSidebar';
import BookCover from '../components/BookCover';
import CartSummary from '../components/CartSummary';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { formatAddress, formatDate, formatPrice, pluralize } from '../utils/format';

const COVER_PREVIEW_LIMIT = 4;

function OrderDetails({ order }) {
  return (
    <div className="order-card__details">
      <div>
        <h3>Books in this order</h3>
        <ul className="order-items">
          {order.items.map((item) => (
            <li key={item.bookId} className="order-item">
              <BookCover book={item} size="xs" />
              <div className="order-item__info">
                <Link to={`/books/${item.bookId}`} className="order-item__title">
                  {item.title}
                </Link>
                <p className="muted">
                  Qty {item.quantity} × {formatPrice(item.price)}
                </p>
              </div>
              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </li>
          ))}
        </ul>
        <h3>Delivery address</h3>
        <p>
          <strong>{order.address.fullName}</strong> · {order.address.mobile}
        </p>
        <p className="muted">{formatAddress(order.address)}</p>
        <h3>Payment</h3>
        <p className="muted">
          {order.payment.label} ({order.payment.detail})
        </p>
      </div>
      <CartSummary title="Bill Details" totals={order.totals} showHints={false} />
    </div>
  );
}

export default function MyOrders() {
  const { user } = useAuth();
  const { getOrdersForUser } = useOrders();
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const orders = getOrdersForUser(user.email);

  return (
    <div className="container page account-layout">
      <AccountSidebar />

      <section className="account-content">
        <div className="section__header">
          <div>
            <h1 className="page-title">
              <Icon name="package" size={24} /> My Orders
            </h1>
            <p className="muted">{pluralize(orders.length, 'order')} placed</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <EmptyState
            icon="package"
            title="No orders yet"
            message="Once you place an order, it will show up here."
            action={
              <Link to="/books" className="btn btn--primary">
                Start Shopping
              </Link>
            }
          />
        ) : (
          <ul className="order-list">
            {orders.map((order) => {
              const isExpanded = expandedOrderId === order.id;
              return (
                <li key={order.id} className="order-card">
                  <dl className="order-card__header">
                    <div>
                      <dt>Order ID</dt>
                      <dd>{order.id}</dd>
                    </div>
                    <div>
                      <dt>Placed on</dt>
                      <dd>{formatDate(order.placedAt)}</dd>
                    </div>
                    <div>
                      <dt>Items</dt>
                      <dd>{order.totals.itemCount}</dd>
                    </div>
                    <div>
                      <dt>Total</dt>
                      <dd>{formatPrice(order.totals.total)}</dd>
                    </div>
                    <span className="status-pill">{order.status}</span>
                  </dl>

                  <div className="order-card__body">
                    <div className="order-card__covers">
                      {order.items.slice(0, COVER_PREVIEW_LIMIT).map((item) => (
                        <BookCover key={item.bookId} book={item} size="xs" />
                      ))}
                    </div>
                    <p className="order-card__titles">{order.items.map((item) => item.title).join(', ')}</p>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? 'Hide Details' : 'View Details'}
                      <Icon name="chevronDown" size={16} className={isExpanded ? 'icon--flipped' : ''} />
                    </button>
                  </div>

                  {isExpanded && <OrderDetails order={order} />}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
