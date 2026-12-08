import { Link, useParams } from 'react-router-dom';
import BookCover from '../components/BookCover';
import CartSummary from '../components/CartSummary';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { formatAddress, formatDate, formatPrice, getFirstName } from '../utils/format';

const DELIVERY_DAYS = 5;

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const { user } = useAuth();
  const { getOrderById } = useOrders();
  const order = getOrderById(orderId);

  if (!order || order.userEmail !== user.email) {
    return (
      <div className="container page">
        <EmptyState
          icon="package"
          title="Order not found"
          message="We couldn't find this order on your account."
          action={
            <Link to="/orders" className="btn btn--primary">
              Go to My Orders
            </Link>
          }
        />
      </div>
    );
  }

  const estimatedDelivery = new Date(order.placedAt);
  estimatedDelivery.setDate(estimatedDelivery.getDate() + DELIVERY_DAYS);

  return (
    <div className="container page confirmation">
      <div className="confirmation__hero">
        <span className="confirmation__check">
          <Icon name="check" size={36} strokeWidth={2.5} />
        </span>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for shopping with BookNest, {getFirstName(user.fullName)}. Your books are being packed.</p>

        <dl className="confirmation__meta">
          <div>
            <dt>Order ID</dt>
            <dd>{order.id}</dd>
          </div>
          <div>
            <dt>Order Date</dt>
            <dd>{formatDate(order.placedAt)}</dd>
          </div>
          <div>
            <dt>Estimated Delivery</dt>
            <dd>{formatDate(estimatedDelivery, { weekday: 'short', day: 'numeric', month: 'short' })}</dd>
          </div>
          <div>
            <dt>Payment</dt>
            <dd>{order.payment.label}</dd>
          </div>
        </dl>
      </div>

      <div className="two-column">
        <section className="panel">
          <h2 className="panel__title">Ordered Books</h2>
          <ul className="order-items">
            {order.items.map((item) => (
              <li key={item.bookId} className="order-item">
                <BookCover book={item} size="xs" />
                <div className="order-item__info">
                  <p className="order-item__title">{item.title}</p>
                  <p className="muted">{item.author}</p>
                  <p className="muted">
                    Qty {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </li>
            ))}
          </ul>

          <div className="confirmation__address">
            <h3>
              <Icon name="mapPin" size={18} /> Delivery Address
            </h3>
            <p>
              <strong>{order.address.fullName}</strong> · {order.address.mobile}
            </p>
            <p>{formatAddress(order.address)}</p>
          </div>
        </section>

        <CartSummary title="Payment Summary" totals={order.totals} showHints={false}>
          <p className="summary-note">Paid via {order.payment.label} ({order.payment.detail})</p>
        </CartSummary>
      </div>

      <div className="confirmation__actions">
        <Link to="/" className="btn btn--primary btn--lg">
          Continue Shopping
        </Link>
        <Link to="/orders" className="btn btn--outline btn--lg">
          View My Orders
        </Link>
      </div>
    </div>
  );
}
