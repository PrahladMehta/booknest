import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import useDropdown from '../hooks/useDropdown';
import { categories } from '../utils/books';
import { formatPrice, getFirstName, getInitials } from '../utils/format';
import Icon from './Icon';
import Logo from './Logo';
import MiniCart from './MiniCart';
import SearchBar from './SearchBar';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/books', label: 'Browse Books', end: true },
];

export default function Header() {
  const { user, logout } = useAuth();
  const { lineItems, totals } = useCart();
  const { count: wishlistCount } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const categoriesMenu = useDropdown();
  const cartMenu = useDropdown();
  const userMenu = useDropdown();

  // Keep the header search box in sync with the search on the Browse page.
  const currentQuery = location.pathname === '/books' ? (searchParams.get('q') ?? '') : '';

  const closeMenus = () => {
    setMobileNavOpen(false);
    categoriesMenu.close();
    cartMenu.close();
    userMenu.close();
  };

  const handleLogout = () => {
    logout();
    closeMenus();
    navigate('/');
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <button
          type="button"
          className="site-header__menu-btn"
          onClick={() => setMobileNavOpen((open) => !open)}
          aria-expanded={mobileNavOpen}
          aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
        >
          <Icon name={mobileNavOpen ? 'close' : 'menu'} />
        </button>

        <Logo onClick={closeMenus} />

        <nav className={`main-nav ${mobileNavOpen ? 'is-open' : ''}`} aria-label="Main">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `main-nav__link ${isActive ? 'is-active' : ''}`}
              onClick={closeMenus}
            >
              {link.label}
            </NavLink>
          ))}

          <div className="nav-dropdown" ref={categoriesMenu.ref}>
            <button
              type="button"
              className={`main-nav__link ${location.search.includes('category=') ? 'is-active' : ''}`}
              onClick={categoriesMenu.toggle}
              aria-expanded={categoriesMenu.isOpen}
              aria-haspopup="true"
            >
              Categories
              <Icon name="chevronDown" size={16} />
            </button>
            {categoriesMenu.isOpen && (
              <div className="dropdown-panel dropdown-panel--categories">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/books?category=${category.id}`}
                    className="dropdown-panel__item"
                    onClick={closeMenus}
                  >
                    <span className="dropdown-panel__icon" style={{ color: category.color }}>
                      <Icon name={category.icon} size={18} />
                    </span>
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <SearchBar key={currentQuery} initialQuery={currentQuery} className="site-header__search" onSearch={closeMenus} />

        <div className="header-actions">
          <Link
            to="/wishlist"
            className="header-action"
            onClick={closeMenus}
            aria-label={`Wishlist, ${wishlistCount} ${wishlistCount === 1 ? 'book' : 'books'}`}
          >
            <span className="header-action__icon">
              <Icon name="heart" size={22} />
              {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
            </span>
          </Link>

          <div className="nav-dropdown" ref={cartMenu.ref}>
            <button
              type="button"
              className="header-action header-action--cart"
              onClick={cartMenu.toggle}
              aria-expanded={cartMenu.isOpen}
              aria-label={`Cart, ${totals.itemCount} items, ${formatPrice(totals.total)}`}
            >
              <span className="header-action__icon">
                <Icon name="cart" size={22} />
                {totals.itemCount > 0 && <span className="badge">{totals.itemCount}</span>}
              </span>
              <span className="header-action__amount">{formatPrice(totals.total)}</span>
            </button>
            {cartMenu.isOpen && <MiniCart lineItems={lineItems} totals={totals} onNavigate={closeMenus} />}
          </div>

          {user ? (
            <div className="nav-dropdown" ref={userMenu.ref}>
              <button
                type="button"
                className="user-chip"
                onClick={userMenu.toggle}
                aria-expanded={userMenu.isOpen}
                aria-haspopup="true"
              >
                <span className="avatar avatar--sm">{getInitials(user.fullName)}</span>
                <span className="user-chip__name">Hi, {getFirstName(user.fullName)}</span>
                <Icon name="chevronDown" size={16} />
              </button>
              {userMenu.isOpen && (
                <div className="dropdown-panel dropdown-panel--right">
                  <div className="dropdown-panel__header">
                    <strong>{user.fullName}</strong>
                    <span>{user.email}</span>
                  </div>
                  <Link to="/account" className="dropdown-panel__item" onClick={closeMenus}>
                    <Icon name="user" size={18} /> My Account
                  </Link>
                  <Link to="/orders" className="dropdown-panel__item" onClick={closeMenus}>
                    <Icon name="package" size={18} /> My Orders
                  </Link>
                  <Link to="/wishlist" className="dropdown-panel__item" onClick={closeMenus}>
                    <Icon name="heart" size={18} /> My Wishlist
                  </Link>
                  <button type="button" className="dropdown-panel__item dropdown-panel__item--danger" onClick={handleLogout}>
                    <Icon name="logout" size={18} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn--light btn--sm header-login" onClick={closeMenus}>
              <Icon name="user" size={16} />
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
