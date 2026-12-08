export default function Rating({ value, count, size = 'sm' }) {
  const fillPercent = Math.max(0, Math.min(100, (value / 5) * 100));

  return (
    <div className={`rating rating--${size}`} aria-label={`Rated ${value} out of 5`}>
      <span className="rating__stars" aria-hidden="true">
        <span className="rating__base">★★★★★</span>
        <span className="rating__fill" style={{ width: `${fillPercent}%` }}>
          ★★★★★
        </span>
      </span>
      <span className="rating__value">{value.toFixed(1)}</span>
      {count !== undefined && <span className="rating__count">({count.toLocaleString('en-IN')})</span>}
    </div>
  );
}
