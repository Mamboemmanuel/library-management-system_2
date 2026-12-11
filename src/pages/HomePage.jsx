import { useCallback, useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function HomePage() {
  const [genres, setGenres] = useState([]);
  const [selectedGenreId, setSelectedGenreId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGenres() {
      try {
        const res = await fetch(`${API_URL}/genres`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();
        setGenres(Array.isArray(data) ? data : data.data ?? []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Failed to fetch genres:', err);
        }
      }
    }

    fetchGenres();
    return () => controller.abort();
  }, []);

  const handleSearch = useCallback((value) => {
    setSearchTerm(value);
  }, []);

  return (
    <div className="home-page">
      <section className="catalog-controls">
        <SearchBar onSearch={handleSearch} />

        <div className="filter-group">
          <label htmlFor="genre-filter" className="control-label">
            Genre
          </label>
          <select
            id="genre-filter"
            value={selectedGenreId}
            onChange={(e) => setSelectedGenreId(e.target.value)}
            className="select-control"
          >
            <option value="">All Genres</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-control" className="control-label">
            Sort by
          </label>
          <select
            id="sort-control"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="select-control"
          >
            <option value="title">Title (A–Z)</option>
            <option value="author">Author (A–Z)</option>
          </select>
        </div>
      </section>

      <BookGrid
        genreId={selectedGenreId}
        search={searchTerm}
        sortBy={sortBy}
      />
    </div>
  );
}
