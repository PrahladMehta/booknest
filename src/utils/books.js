import books from '../data/books.json';
import categories from '../data/categories.json';

export { books, categories };

const booksById = new Map(books.map((book) => [book.id, book]));

export const getBookById = (id) => booksById.get(Number(id));

export const getCategoryById = (id) => categories.find((category) => category.id === id);

export const getCategoryName = (id) => getCategoryById(id)?.name ?? id;

export const getFeaturedBooks = () => books.filter((book) => book.featured);

export const countBooksInCategory = (categoryId) =>
  books.filter((book) => book.category === categoryId).length;

export const MAX_BOOK_PRICE = Math.ceil(Math.max(...books.map((book) => book.price)) / 100) * 100;

/** Books from the same category first, then the most popular of the rest. */
export function getRelatedBooks(book, limit = 5) {
  const sameCategory = books.filter((item) => item.id !== book.id && item.category === book.category);
  const others = books
    .filter((item) => item.id !== book.id && item.category !== book.category)
    .sort((a, b) => b.popularity - a.popularity);

  return [...sameCategory, ...others].slice(0, limit);
}
