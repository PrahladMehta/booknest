import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../components/BookCard';
import Breadcrumbs from '../components/Breadcrumbs';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import Pagination from '../components/Pagination';
import { books, categories, countBooksInCategory, getCategoryName, MAX_BOOK_PRICE } from '../utils/books';
import { formatPrice, pluralize } from '../utils/format';

const SORT_OPTIONS = [
  { value: 'popular', label: 'Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'newest', label: 'Newest First' },
];

const RATING_OPTIONS = [4.5, 4];
const MIN_PRICE = 100;
const PAGE_SIZE = 12;

function sortBooks(list, sortBy) {
  const sorted = [...list];
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    case 'newest':
      return sorted.sort((a, b) => b.publishedYear - a.publishedYear);
    default:
      return sorted.sort((a, b) => b.popularity - a.popularity);
  }
}

export default function BrowseBooks() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Filters live in the URL so they survive refresh and can be linked to (e.g. from the Home categories).
  const query = searchParams.get('q') ?? '';
  const categoryParam = searchParams.get('category') ?? '';
  const selectedCategories = categoryParam.split(',').filter(Boolean);
  const maxPrice = Number(searchParams.get('maxPrice')) || MAX_BOOK_PRICE;
  const minRating = Number(searchParams.get('rating')) || 0;
  const sortBy = searchParams.get('sort') ?? 'popular';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const updateParams = (updates) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(updates).forEach(([key, value]) => {
        if (value === '' || value === null || value === undefined) next.delete(key);
        else next.set(key, String(value));
      });
      // Any filter change goes back to the first page.
      if (!('page' in updates)) next.delete('page');
      return next;
    });
  };

  const toggleCategory = (categoryId) => {
    const next = selectedCategories.includes(categoryId)
      ? selectedCategories.filter((id) => id !== categoryId)
      : [...selectedCategories, categoryId];
    updateParams({ category: next.join(',') });
  };

  const clearFilters = () => setSearchParams(query ? { q: query } : {});

  const filteredBooks = useMemo(() => {
    const term = query.trim().toLowerCase();
    const categoryIds = categoryParam.split(',').filter(Boolean);

    const matches = books.filter((book) => {
      if (term && !book.title.toLowerCase().includes(term) && !book.author.toLowerCase().includes(term)) return false;
      if (categoryIds.length > 0 && !categoryIds.includes(book.category)) return false;
      if (book.price > maxPrice) return false;
      if (book.rating < minRating) return false;
      return true;
    });

    return sortBooks(matches, sortBy);
  }, [query, categoryParam, maxPrice, minRating, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleBooks = filteredBooks.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const activeFilterCount = selectedCategories.length + (maxPrice < MAX_BOOK_PRICE ? 1 : 0) + (minRating ? 1 : 0);
  const pageTitle = selectedCategories.length === 1 ? getCategoryName(selectedCategories[0]) : 'Browse Books';

  const breadcrumbs = [{ label: 'Home', to: '/' }, { label: 'Browse Books', to: '/books' }];
  if (selectedCategories.length === 1) breadcrumbs.push({ label: pageTitle });

  const handlePageChange = (nextPage) => {
    updateParams({ page: nextPage === 1 ? '' : nextPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container page">
      <Breadcrumbs items={breadcrumbs} />

      <div className="browse-layout">
        <aside className={`filters ${filtersOpen ? 'is-open' : ''}`} aria-label="Filters">
          <div className="filters__header">
            <h2>Filters</h2>
            {activeFilterCount > 0 && (
              <button type="button" className="link-btn" onClick={clearFilters}>
                Clear all
              </button>
            )}
            <button type="button" className="filters__close" onClick={() => setFiltersOpen(false)} aria-label="Close filters">
              <Icon name="close" size={20} />
            </button>
          </div>

          <fieldset className="filter-group">
            <legend>Categories</legend>
            {categories.map((category) => (
              <label key={category.id} className="check">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.id)}
                  onChange={() => toggleCategory(category.id)}
                />
                <span>{category.name}</span>
                <span className="check__count">{countBooksInCategory(category.id)}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="filter-group">
            <legend>Price</legend>
            <input
              type="range"
              className="range"
              min={MIN_PRICE}
              max={MAX_BOOK_PRICE}
              step={50}
              value={maxPrice}
              onChange={(event) => {
                const value = Number(event.target.value);
                updateParams({ maxPrice: value >= MAX_BOOK_PRICE ? '' : value });
              }}
              aria-label="Maximum price"
            />
            <div className="range__labels">
              <span>{formatPrice(MIN_PRICE)}</span>
              <span>Up to {formatPrice(maxPrice)}</span>
            </div>
          </fieldset>

          <fieldset className="filter-group">
            <legend>Customer Rating</legend>
            {RATING_OPTIONS.map((rating) => (
              <label key={rating} className="check">
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === rating}
                  onChange={() => updateParams({ rating })}
                />
                <span>
                  {rating}
                  <span className="star">★</span> &amp; above
                </span>
              </label>
            ))}
            <label className="check">
              <input type="radio" name="rating" checked={minRating === 0} onChange={() => updateParams({ rating: '' })} />
              <span>Any rating</span>
            </label>
          </fieldset>

          <button type="button" className="btn btn--primary btn--block filters__apply" onClick={() => setFiltersOpen(false)}>
            Show {pluralize(filteredBooks.length, 'book')}
          </button>
        </aside>
        {filtersOpen && <div className="filters-backdrop" onClick={() => setFiltersOpen(false)} aria-hidden="true" />}

        <section className="browse-results">
          <div className="browse-toolbar">
            <div>
              <h1 className="page-title">{pageTitle}</h1>
              <p className="muted">
                {query ? (
                  <>
                    {pluralize(filteredBooks.length, 'result')} for “<strong>{query}</strong>”
                  </>
                ) : (
                  `Showing ${pluralize(filteredBooks.length, 'book')}`
                )}
              </p>
            </div>
            <div className="browse-toolbar__actions">
              <button type="button" className="btn btn--outline btn--sm filters-toggle" onClick={() => setFiltersOpen(true)}>
                <Icon name="filter" size={16} />
                Filters{activeFilterCount > 0 && ` (${activeFilterCount})`}
              </button>
              <label className="sort-select">
                <span>Sort by</span>
                <select
                  value={sortBy}
                  onChange={(event) => updateParams({ sort: event.target.value === 'popular' ? '' : event.target.value })}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {query && (
            <div className="chips">
              <span className="chip">
                Search: {query}
                <button type="button" onClick={() => updateParams({ q: '' })} aria-label="Clear search">
                  <Icon name="close" size={12} strokeWidth={2.5} />
                </button>
              </span>
            </div>
          )}

          {visibleBooks.length > 0 ? (
            <div className="book-grid book-grid--browse">
              {visibleBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="search"
              title="No books found"
              message="Try another search term or remove a few filters."
              action={
                <button type="button" className="btn btn--primary" onClick={() => setSearchParams({})}>
                  Reset search and filters
                </button>
              }
            />
          )}

          {totalPages > 1 && (
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
          )}
        </section>
      </div>
    </div>
  );
}
