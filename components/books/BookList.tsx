import React from 'react';
import BookCard from './BookCard';
import { Book } from '../../contexts/BookContext';

interface BookListProps {
  books: Book[];
  title?: string;
  description?: string;
  featured?: boolean;
  grid?: 'small' | 'medium' | 'large';
}

const BookList: React.FC<BookListProps> = ({ 
  books, 
  title, 
  description,
  featured = false,
  grid = 'medium' 
}) => {
  // Define grid classes based on size
  const gridClasses = {
    small: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
    medium: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    large: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
  };

  if (books.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">No books found</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Optional Header */}
      {(title || description) && (
        <div className="mb-6">
          {title && <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>}
          {description && <p className="text-gray-600">{description}</p>}
        </div>
      )}

      {/* Books Grid */}
      <div className={`grid ${gridClasses[grid]} gap-6`}>
        {books.map(book => (
          <BookCard key={book.id} book={book} featured={featured} />
        ))}
      </div>
    </div>
  );
};

export default BookList;