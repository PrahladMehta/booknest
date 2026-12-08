import { Link } from 'react-router-dom';
import AccountSidebar from '../components/AccountSidebar';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useWishlist } from '../context/WishlistContext';
import { formatDate, formatPrice, getInitials, pluralize } from '../utils/format';

export default function Account() {
  const { user } = useAuth();
  const { getOrdersForUser } = useOrders();
  const { count: wishlistCount } = useWishlist();
  const { totals } = useCart();

  const orders = getOrdersForUser(user.email);
  const totalSpent = orders.reduce((sum, order) => sum + order.totals.total, 0);
  const latestOrder = orders[0];

  const stats = [
    { label: 'Orders placed', value: orders.length, icon: 'package', to: '/orders' },
    { label: 'Books in wishlist', value: wishlistCount, icon: 'heart', to: '/wishlist' },
    { label: 'Items in cart', value: totals.itemCount, icon: 'cart', to: '/cart' },
    { label: 'Total spent', value: formatPrice(totalSpent), icon: 'tag', to: '/orders' },
  ];

  return (
    <div className="container page account-layout">
      <AccountSidebar />

      <section className="account-content">
        <h1 className="page-title">My Account</h1>

        <div className="panel profile-card">
          <span className="avatar avatar--lg">{getInitials(user.fullName)}</span>
          <div>
            <h2>{user.fullName}</h2>
            <p className="muted">
              <Icon name="mail" size={16} /> {user.email}
            </p>
            <p className="muted">
              <Icon name="clock" size={16} /> Member since {formatDate(user.joinedAt, { month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        <div className="stat-grid">
          {stats.map((stat) => (
            <Link key={stat.label} to={stat.to} className="stat-card">
              <span className="stat-card__icon">
                <Icon name={stat.icon} size={20} />
              </span>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </Link>
          ))}
        </div>

        <div className="panel">
          <div className="panel__header">
            <h2 className="panel__title">Latest Order</h2>
            {latestOrder && (
              <Link to="/orders" className="link-arrow">
                All orders <Icon name="chevronRight" size={16} />
              </Link>
            )}
          </div>
          {latestOrder ? (
            <p>
              <strong>{latestOrder.id}</strong> · {formatDate(latestOrder.placedAt)} ·{' '}
              {pluralize(latestOrder.totals.itemCount, 'item')} · {formatPrice(latestOrder.totals.total)}
            </p>
          ) : (
            <p className="muted">
              You haven&apos;t placed any orders yet. <Link to="/books">Find something to read</Link>.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
