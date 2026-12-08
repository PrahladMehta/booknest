import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import BookCard from '../components/BookCard';
import BookCover from '../components/BookCover';
import Breadcrumbs from '../components/Breadcrumbs';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import Price from '../components/Price';
import QuantitySelector from '../components/QuantitySelector';
import Rating from '../components/Rating';
import WishlistButton from '../components/WishlistButton';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getBookById, getCategoryById, getRelatedBooks } from '../utils/books';
import { formatPrice } from '../utils/format';
import { FREE_DELIVERY_THRESHOLD } from '../utils/pricing';

function BookDetailsContent({ book }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, getQuantity } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const category = getCategoryById(book.category);
  const relatedBooks = getRelatedBooks(book);
  const quantityInCart = getQuantity(book.id);

  const handleAddToCart = () => {
    addToCart(book.id, quantity);
    showToast(`Added ${quantity} × "${book.title}" to your cart`);
  };

  const handleBuyNow = () => {
    addToCart(book.id, quantity);
    navigate('/cart');
  };

  const bookInfo = [
    { label: 'Publisher', value: book.publisher },
    { label: 'Language', value: book.language },
    { label: 'Pages', value: book.pages },
    { label: 'Published', value: book.publishedYear },
    { label: 'Category', value: category.name },
  ];

  return (
    <div className="container page">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Browse Books', to: '/books' },
          { label: category.name, to: `/books?category=${category.id}` },
          { label: book.title },
        ]}
      />

      <div className="details">
        <div className="details__media">
          <BookCover book={book} size="lg" />
        </div>

        <div className="details__info">
          <Link to={`/books?category=${category.id}`} className="tag">
            {category.name}
          </Link>
          <h1 className="details__title">{book.title}</h1>
          <p className="details__author">
            by <strong>{book.author}</strong>
          </p>
          <Rating value={book.rating} count={book.reviews} size="md" />
          <Price price={book.price} originalPrice={book.originalPrice} size="lg" />
          <p className="details__tax">Inclusive of all taxes</p>
          <p className="details__description">{book.description}</p>

          <div className="details__purchase">
            <div className="details__qty">
              <span>Quantity</span>
              <QuantitySelector value={quantity} onChange={setQuantity} />
            </div>
            {quantityInCart > 0 && (
              <p className="details__in-cart">
                <Icon name="check" size={16} strokeWidth={2.5} />
                {quantityInCart} already in your cart
              </p>
            )}
            <div className="details__buttons">
              <button type="button" className="btn btn--primary btn--lg" onClick={handleAddToCart}>
                <Icon name="cart" size={18} />
                Add to Cart
              </button>
              <button type="button" className="btn btn--accent btn--lg" onClick={handleBuyNow}>
                Buy Now
              </button>
              <WishlistButton book={book} variant="button" />
            </div>
          </div>

          <ul className="details__perks">
            <li>
              <Icon name="truck" size={18} /> Free delivery on orders above {formatPrice(FREE_DELIVERY_THRESHOLD)}
            </li>
            <li>
              <Icon name="refresh" size={18} /> 7-day easy returns
            </li>
            <li>
              <Icon name="shield" size={18} /> Secure checkout
            </li>
          </ul>
        </div>

        <aside className="details__specs">
          <h2>Book Information</h2>
          <dl>
            {bookInfo.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section className="section">
        <div className="section__header">
          <h2>You May Also Like</h2>
        </div>
        <div className="book-grid">
          {relatedBooks.map((related) => (
            <BookCard key={related.id} book={related} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function BookDetails() {
  const { bookId } = useParams();
  const book = getBookById(bookId);

  if (!book) {
    return (
      <div className="container page">
        <EmptyState
          icon="book"
          title="Book not found"
          message="We couldn't find the book you were looking for."
          action={
            <Link to="/books" className="btn btn--primary">
              Browse Books
            </Link>
          }
        />
      </div>
    );
  }

  // The key resets the quantity picker when moving between books.
  return <BookDetailsContent key={book.id} book={book} />;
}
