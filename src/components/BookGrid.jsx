import { useEffect, useMemo, useState } from 'react';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookCardSkeleton() {
  return (
    <div className="book-card skeleton-card" aria-hidden="true">
      <div className="book-card-body">
        <div className="skeleton skeleton-badge" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-author" />
        <div className="skeleton skeleton-meta" />
      </div>
      <div className="book-card-footer">
        <div className="skeleton skeleton-pill" />
        <div className="skeleton skeleton-link" />
      </div>
    </div>
  );
}

export default function BookGrid({ genreId = '', search = '', sortBy = 'title' }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();
        if (genreId) params.set('genreId', genreId);
        if (search) params.set('search', search);
        params.set('limit', '50');

        const queryString = params.toString();
        const url = `${API_URL}/books${queryString ? `?${queryString}` : ''}`;

        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Failed to load books (HTTP ${response.status})`);
        }

        const payload = await response.json();
        const list = Array.isArray(payload) ? payload : payload.data ?? [];
        setBooks(list);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to load books right now.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();
    return () => controller.abort();
  }, [genreId, search]);

  const sortedBooks = useMemo(() => {
    const copy = [...books];
    copy.sort((a, b) => {
      if (sortBy === 'author') {
        return (a.author || '').localeCompare(b.author || '');
      }
      return (a.title || '').localeCompare(b.title || '');
    });
    return copy;
  }, [books, sortBy]);

  if (loading) {
    return (
      <section className="book-grid" aria-busy="true" aria-label="Loading books">
        {Array.from({ length: 6 }).map((_, index) => (
          <BookCardSkeleton key={index} />
        ))}
      </section>
    );
  }

  if (error) {
    return (
      <div className="state-box state-error" role="alert">
        <p>{error}</p>
      </div>
    );
  }

  if (sortedBooks.length === 0) {
    return (
      <div className="state-box state-empty">
        <p>No books matched your current search or genre filter.</p>
      </div>
    );
  }

  return (
    <section className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  );
}
