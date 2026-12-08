import { formatPrice } from '../utils/format';
import { getDiscountPercent } from '../utils/pricing';

export default function Price({ price, originalPrice, size = 'md' }) {
  const percentOff = getDiscountPercent(price, originalPrice);

  return (
    <div className={`price price--${size}`}>
      <span className="price__current">{formatPrice(price)}</span>
      {percentOff > 0 && (
        <>
          <span className="price__original">{formatPrice(originalPrice)}</span>
          <span className="price__off">{percentOff}% off</span>
        </>
      )}
    </div>
  );
}
