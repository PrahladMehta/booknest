import { Link } from 'react-router-dom';
import { categories } from '../utils/books';
import Icon from './Icon';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo />
          <p>Your neighbourhood bookstore, online. Find stories, ideas and skills that stay with you.</p>
        </div>

        <div>
          <h3>Shop</h3>
          <ul>
            <li><Link to="/books">Browse Books</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/orders">My Orders</Link></li>
          </ul>
        </div>

        <div>
          <h3>Categories</h3>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={`/books?category=${category.id}`}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Help</h3>
          <ul className="site-footer__contact">
            <li><Icon name="mail" size={16} /> support@booknest.example</li>
            <li><Icon name="phone" size={16} /> +91 98765 43210</li>
            <li><Icon name="clock" size={16} /> Mon – Sat, 9 am – 7 pm</li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container">
          © {new Date().getFullYear()} BookNest. A demo store: no real orders or payments are processed.
        </div>
      </div>
    </footer>
  );
}
