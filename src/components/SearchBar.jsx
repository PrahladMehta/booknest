import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from './Icon';

export default function SearchBar({ initialQuery = '', className = '', onSearch }) {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/books?q=${encodeURIComponent(trimmed)}` : '/books');
    onSearch?.();
  };

  return (
    <form className={`search-bar ${className}`} role="search" onSubmit={handleSubmit}>
      <Icon name="search" size={18} className="search-bar__icon" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by title or author"
        aria-label="Search books by title or author"
      />
      <button type="submit" className="search-bar__submit">
        Search
      </button>
    </form>
  );
}
