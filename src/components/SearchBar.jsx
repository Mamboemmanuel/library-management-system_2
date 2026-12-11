import { useEffect, useState } from 'react';

export default function SearchBar({ initialValue = '', onSearch, delay = 350 }) {
  const [query, setQuery] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query.trim());
    }, delay);

    return () => clearTimeout(timer);
  }, [query, delay, onSearch]);

  return (
    <div className="search-bar">
      <label htmlFor="catalog-search" className="sr-only">
        Search by title or author
      </label>
      <input
        id="catalog-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search books by title or author..."
        className="search-input"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery('')}
          className="clear-btn"
          aria-label="Clear search"
        >
          Clear
        </button>
      )}
    </div>
  );
}
