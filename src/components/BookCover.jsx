/**
 * Draws a book cover from the colours in the catalogue, so the app
 * needs no image files and every cover still looks distinct.
 */
export default function BookCover({ book, size = 'md' }) {
  const { title, author, cover } = book;
  const style = {
    '--cover-bg': cover.bg,
    '--cover-accent': cover.accent,
    '--cover-text': cover.text,
  };

  return (
    <div
      className={`book-cover book-cover--${size} book-cover--style-${cover.style ?? 1}`}
      style={style}
      role="img"
      aria-label={`Cover of ${title} by ${author}`}
    >
      <span className="book-cover__band" />
      <span className="book-cover__title">{title}</span>
      <span className="book-cover__author">{author}</span>
    </div>
  );
}
