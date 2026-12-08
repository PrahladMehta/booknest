import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getInitials } from '../utils/format';
import Icon from './Icon';

const ACCOUNT_LINKS = [
  { to: '/account', label: 'My Account', icon: 'user' },
  { to: '/orders', label: 'My Orders', icon: 'package' },
  { to: '/wishlist', label: 'My Wishlist', icon: 'heart' },
  { to: '/cart', label: 'My Cart', icon: 'cart' },
];

export default function AccountSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="account-sidebar">
      <div className="account-sidebar__profile">
        <span className="avatar">{getInitials(user.fullName)}</span>
        <div>
          <p className="account-sidebar__greeting">Hello,</p>
          <p className="account-sidebar__name">{user.fullName}</p>
        </div>
      </div>
      <nav className="account-sidebar__nav" aria-label="Account">
        {ACCOUNT_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `account-sidebar__link ${isActive ? 'is-active' : ''}`}
          >
            <Icon name={link.icon} size={18} />
            {link.label}
          </NavLink>
        ))}
        <button type="button" className="account-sidebar__link account-sidebar__link--danger" onClick={handleLogout}>
          <Icon name="logout" size={18} />
          Logout
        </button>
      </nav>
    </aside>
  );
}
