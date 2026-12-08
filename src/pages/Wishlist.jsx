import { Link } from 'react-router-dom';
import AccountSidebar from '../components/AccountSidebar';
import BookCard from '../components/BookCard';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { getBookById } from '../utils/books';
import { pluralize } from '../utils/format';

export default function Wishlist() {
  const { user } = useAuth();
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const wishlistBooks = wishlistIds.map(getBookById).filter(Boolean);

  const handleRemove = (book) => {
    removeFromWishlist(book.id);
    showToast(`Removed "${book.title}" from your wishlist`, 'wishlist');
  };

  const handleAddAllToCart = () => {
    wishlistBooks.forEach((book) => addToCart(book.id));
    showToast(`Added ${pluralize(wishlistBooks.length, 'book')} to your cart`);
  };

  return (
    <div className={`container page ${user ? 'account-layout' : ''}`}>
      {user && <AccountSidebar />}

      <section className="account-content">
        <div className="section__header">
          <div>
            <h1 className="page-title">
              <Icon name="heart" size={24} /> My Wishlist
            </h1>
            <p className="muted">{pluralize(wishlistBooks.length, 'book')} saved</p>
          </div>
          {wishlistBooks.length > 0 && (
            <button type="button" className="btn btn--outline btn--sm" onClick={handleAddAllToCart}>
              <Icon name="cart" size={16} />
              Add all to cart
            </button>
          )}
        </div>

        {wishlistBooks.length === 0 ? (
          <EmptyState
            icon="heart"
            title="Your wishlist is empty"
            message="Tap the heart on any book to save it here for later."
            action={
              <Link to="/books" className="btn btn--primary">
                Browse Books
              </Link>
            }
          />
        ) : (
          <div className="book-grid book-grid--compact">
            {wishlistBooks.map((book) => (
              <BookCard key={book.id} book={book} onRemove={handleRemove} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
