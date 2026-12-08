import { Link } from 'react-router-dom';
import BookCard from '../components/BookCard';
import BookStack from '../components/BookStack';
import Icon from '../components/Icon';
import { categories, countBooksInCategory, getFeaturedBooks } from '../utils/books';
import { formatPrice, pluralize } from '../utils/format';
import { DISCOUNT_RATE, DISCOUNT_THRESHOLD, FREE_DELIVERY_THRESHOLD } from '../utils/pricing';

const PERKS = [
  { icon: 'truck', title: 'Free Delivery', text: `On orders above ${formatPrice(FREE_DELIVERY_THRESHOLD)}` },
  { icon: 'tag', title: `${DISCOUNT_RATE * 100}% Off`, text: `On orders above ${formatPrice(DISCOUNT_THRESHOLD)}` },
  { icon: 'refresh', title: 'Easy Returns', text: '7-day return window' },
  { icon: 'shield', title: 'Secure Checkout', text: 'Simple and safe payments' },
];

export default function Home() {
  const featuredBooks = getFeaturedBooks();

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="eyebrow">Welcome to BookNest</span>
            <h1>
              Discover <span className="hero__dot">·</span> Read <span className="hero__dot">·</span> Collect
            </h1>
            <p>
              Your next favourite book is waiting. Explore bestsellers in fiction, self-help, business, technology,
              history and more.
            </p>
            <div className="hero__actions">
              <Link to="/books" className="btn btn--accent btn--lg">
                Browse Books
                <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/books?sort=rating" className="btn btn--ghost btn--lg">
                Top Rated
              </Link>
            </div>
          </div>
          <div className="hero__art">
            <BookStack />
          </div>
        </div>
      </section>

      <section className="container perks" aria-label="Why shop with us">
        {PERKS.map((perk) => (
          <div key={perk.title} className="perk">
            <span className="perk__icon">
              <Icon name={perk.icon} size={22} />
            </span>
            <div>
              <h3>{perk.title}</h3>
              <p>{perk.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="container section">
        <div className="section__header">
          <h2>Featured Books</h2>
          <Link to="/books" className="link-arrow">
            View all
            <Icon name="chevronRight" size={16} />
          </Link>
        </div>
        <div className="book-grid">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section__header">
          <h2>Browse by Categories</h2>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/books?category=${category.id}`}
              className="category-tile"
              style={{ '--tile-color': category.color }}
            >
              <span className="category-tile__icon">
                <Icon name={category.icon} size={24} />
              </span>
              <span className="category-tile__name">{category.name}</span>
              <span className="category-tile__count">{pluralize(countBooksInCategory(category.id), 'book')}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
