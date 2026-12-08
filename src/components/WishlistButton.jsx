import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import Icon from './Icon';

export default function WishlistButton({ book, variant = 'icon' }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const saved = isWishlisted(book.id);

  const handleClick = (event) => {
    // The button sits on top of a card link, so keep the click here.
    event.preventDefault();
    event.stopPropagation();
    const added = toggleWishlist(book.id);
    showToast(added ? `Saved "${book.title}" to your wishlist` : `Removed "${book.title}" from your wishlist`, 'wishlist');
  };

  if (variant === 'button') {
    return (
      <button
        type="button"
        className={`btn btn--outline ${saved ? 'is-active' : ''}`}
        onClick={handleClick}
        aria-pressed={saved}
      >
        <Icon name="heart" size={18} filled={saved} />
        {saved ? 'Wishlisted' : 'Add to Wishlist'}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`wishlist-toggle ${saved ? 'is-active' : ''}`}
      onClick={handleClick}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${book.title} from wishlist` : `Add ${book.title} to wishlist`}
    >
      <Icon name="heart" size={18} filled={saved} />
    </button>
  );
}
