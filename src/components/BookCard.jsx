import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  const totalCopies = book.totalCopies ?? book.copiesTotal ?? 0;
  const availableCopies = book.copiesAvail ?? totalCopies;

  return (
    <article className="book-card">
      <div className="book-card-body">
        {book.genre?.name && (
          <span className="genre-badge">{book.genre.name}</span>
        )}
        <h2 className="book-title">
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </h2>
        <p className="book-author">by {book.author}</p>
        {book.publishedYear && (
          <p className="book-meta">Published {book.publishedYear}</p>
        )}
      </div>

      <div className="book-card-footer">
        <span className="copies-pill">
          {availableCopies} / {totalCopies} available
        </span>
        <Link to={`/books/${book.id}`} className="details-link">
          View details
        </Link>
      </div>
    </article>
  );
}
