import { useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';
import { WishlistContext } from './WishlistContext';

export default function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useLocalStorage(STORAGE_KEYS.wishlist, []);

  const isWishlisted = useCallback((bookId) => wishlistIds.includes(bookId), [wishlistIds]);

  const removeFromWishlist = useCallback(
    (bookId) => setWishlistIds((prev) => prev.filter((id) => id !== bookId)),
    [setWishlistIds],
  );

  /** Adds or removes a book. Returns true when the book was added. */
  const toggleWishlist = useCallback(
    (bookId) => {
      const willAdd = !wishlistIds.includes(bookId);
      setWishlistIds((prev) => (willAdd ? [...prev.filter((id) => id !== bookId), bookId] : prev.filter((id) => id !== bookId)));
      return willAdd;
    },
    [wishlistIds, setWishlistIds],
  );

  const value = useMemo(
    () => ({ wishlistIds, count: wishlistIds.length, isWishlisted, toggleWishlist, removeFromWishlist }),
    [wishlistIds, isWishlisted, toggleWishlist, removeFromWishlist],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
