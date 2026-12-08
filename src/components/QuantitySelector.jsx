import { MAX_QUANTITY_PER_BOOK } from '../utils/pricing';
import Icon from './Icon';

export default function QuantitySelector({ value, onChange, min = 1, max = MAX_QUANTITY_PER_BOOK, size = 'md', label = 'Quantity' }) {
  return (
    <div className={`qty qty--${size}`} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Icon name="minus" size={14} strokeWidth={2.2} />
      </button>
      <span className="qty__value" aria-live="polite">
        {value}
      </span>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Icon name="plus" size={14} strokeWidth={2.2} />
      </button>
    </div>
  );
}
