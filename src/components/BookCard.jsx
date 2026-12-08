import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import BookCover from './BookCover';
import Icon from './Icon';
import Price from './Price';
import Rating from './Rating';
import WishlistButton from './WishlistButton';

/**
 * Card used on Home, Browse, Book Details and Wishlist.
 * Pass onRemove to show a remove button instead of the wishlist heart.
 */
export default function BookCard({ book, onRemove }) {
  const { addToCart, getQuantity } = useCart();
  const { showToast } = useToast();
  const quantityInCart = getQuantity(book.id);
  const detailsPath = `/books/${book.id}`;

  const handleAddToCart = () => {
    addToCart(book.id);
    showToast(`Added "${book.title}" to your cart`);
  };

  return (
    <article className="book-card">
      <div className="book-card__media">
        <Link to={detailsPath} className="book-card__cover-link" aria-label={`View details of ${book.title}`}>
          <BookCover book={book} />
        </Link>
        {onRemove ? (
          <button
            type="button"
            className="book-card__remove"
            onClick={() => onRemove(book)}
            aria-label={`Remove ${book.title} from wishlist`}
          >
            <Icon name="trash" size={16} />
          </button>
        ) : (
          <WishlistButton book={book} />
        )}
        {quantityInCart > 0 && <span className="book-card__in-cart">{quantityInCart} in cart</span>}
      </div>

      <div className="book-card__body">
        <Link to={detailsPath} className="book-card__title">
          {book.title}
        </Link>
        <p className="book-card__author">{book.author}</p>
        <Rating value={book.rating} count={book.reviews} />
        <Price price={book.price} originalPrice={book.originalPrice} size="sm" />
        <button type="button" className="btn btn--primary btn--sm btn--block" onClick={handleAddToCart}>
          <Icon name="cart" size={16} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
