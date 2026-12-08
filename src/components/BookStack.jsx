const SPINES = [
  { label: 'History', color: '#8b5cf6', width: '74%', offset: '10%' },
  { label: 'Technology', color: '#0ea5e9', width: '84%', offset: '2%' },
  { label: 'Business', color: '#f59e0b', width: '78%', offset: '8%' },
  { label: 'Self-Help', color: '#ef4444', width: '88%', offset: '0%' },
  { label: 'Fiction', color: '#10b981', width: '82%', offset: '5%' },
];

/** Decorative stack of books with a mug, used in the hero and auth pages. */
export default function BookStack() {
  return (
    <div className="book-stack" aria-hidden="true">
      <div className="book-stack__books">
        {SPINES.map((spine) => (
          <div
            key={spine.label}
            className="book-stack__spine"
            style={{ background: spine.color, width: spine.width, marginLeft: spine.offset }}
          >
            <span>{spine.label}</span>
          </div>
        ))}
      </div>
      <div className="book-stack__mug">
        <span className="book-stack__steam" />
      </div>
    </div>
  );
}
