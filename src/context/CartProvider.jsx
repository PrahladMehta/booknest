import { useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { getBookById } from '../utils/books';
import { STORAGE_KEYS } from '../utils/constants';
import { calculateTotals, MAX_QUANTITY_PER_BOOK } from '../utils/pricing';
import { CartContext } from './CartContext';

const clampQuantity = (quantity) => Math.min(Math.max(quantity, 1), MAX_QUANTITY_PER_BOOK);

export default function CartProvider({ children }) {
  // Only ids and quantities are stored; book details always come from the catalogue.
  const [cartItems, setCartItems] = useLocalStorage(STORAGE_KEYS.cart, []);

  const addToCart = useCallback(
    (bookId, quantity = 1) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.bookId === bookId);
        if (existing) {
          return prev.map((item) =>
            item.bookId === bookId ? { ...item, quantity: clampQuantity(item.quantity + quantity) } : item,
          );
        }
        return [...prev, { bookId, quantity: clampQuantity(quantity) }];
      });
    },
    [setCartItems],
  );

  const updateQuantity = useCallback(
    (bookId, quantity) => {
      setCartItems((prev) =>
        prev.map((item) => (item.bookId === bookId ? { ...item, quantity: clampQuantity(quantity) } : item)),
      );
    },
    [setCartItems],
  );

  const removeFromCart = useCallback(
    (bookId) => setCartItems((prev) => prev.filter((item) => item.bookId !== bookId)),
    [setCartItems],
  );

  const clearCart = useCallback(() => setCartItems([]), [setCartItems]);

  const lineItems = useMemo(
    () =>
      cartItems
        .map(({ bookId, quantity }) => {
          const book = getBookById(bookId);
          return book ? { ...book, bookId, quantity } : null;
        })
        .filter(Boolean),
    [cartItems],
  );

  const totals = useMemo(() => calculateTotals(lineItems), [lineItems]);

  const getQuantity = useCallback(
    (bookId) => cartItems.find((item) => item.bookId === bookId)?.quantity ?? 0,
    [cartItems],
  );

  const value = useMemo(
    () => ({ lineItems, totals, addToCart, updateQuantity, removeFromCart, clearCart, getQuantity }),
    [lineItems, totals, addToCart, updateQuantity, removeFromCart, clearCart, getQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
