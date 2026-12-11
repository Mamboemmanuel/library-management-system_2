import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Book not found.'
              : `Failed to load book details (HTTP ${response.status})`,
          );
        }
        const data = await response.json();
        setBook(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to load book details.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="book-detail skeleton-detail" aria-busy="true">
        <div className="skeleton skeleton-link" />
        <div className="skeleton skeleton-badge" />
        <div className="skeleton skeleton-detail-title" />
        <div className="skeleton skeleton-author" />
        <div className="skeleton skeleton-detail-box" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="book-detail">
        <Link to="/" className="back-link">
          &larr; Back to Catalog
        </Link>
        <div className="state-box state-error" role="alert">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!book) {
    return null;
  }

  const totalCopies = book.totalCopies ?? book.copiesTotal ?? 0;
  const availableCopies = book.copiesAvail ?? totalCopies;

  return (
    <article className="book-detail">
      <Link to="/" className="back-link">
        &larr; Back to Catalog
      </Link>

      <div className="detail-card">
        {book.genre?.name && (
          <span className="genre-badge">{book.genre.name}</span>
        )}
        <h1 className="detail-title">{book.title}</h1>
        <p className="detail-author">by {book.author}</p>

        <dl className="detail-specs">
          <div>
            <dt>ISBN</dt>
            <dd>{book.isbn}</dd>
          </div>
          {book.publishedYear && (
            <div>
              <dt>Published Year</dt>
              <dd>{book.publishedYear}</dd>
            </div>
          )}
          <div>
            <dt>Genre</dt>
            <dd>{book.genre?.name || 'Uncategorized'}</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>
              {availableCopies} of {totalCopies} copies available
            </dd>
          </div>
        </dl>

        {book.genre?.description && (
          <p className="genre-description">{book.genre.description}</p>
        )}
      </div>
    </article>
  );
}
