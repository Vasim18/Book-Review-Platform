import React from 'react';
import { Link } from 'react-router-dom';
import { Star, BookmarkPlus, BookmarkCheck } from 'lucide-react';
import { Book } from '../../contexts/BookContext';
import { useUser } from '../../contexts/UserContext';

interface BookCardProps {
  book: Book;
  featured?: boolean;
}

const BookCard: React.FC<BookCardProps> = ({ book, featured = false }) => {
  const { isLoggedIn, isBookSaved, saveBook, unsaveBook } = useUser();
  const saved = isBookSaved(book.id);

  const handleSaveToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (saved) {
      unsaveBook(book.id);
    } else {
      saveBook(book.id);
    }
  };

  if (featured) {
    return (
      <div className="relative group h-full">
        <Link to={`/books/${book.id}`} className="block h-full">
          <div className="relative h-full overflow-hidden rounded-lg shadow-lg transform transition duration-300 group-hover:scale-[1.02] group-hover:shadow-xl">
            {/* Cover Image */}
            <div className="absolute inset-0">
              <img 
                src={book.cover} 
                alt={book.title} 
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            </div>
            
            {/* Content */}
            <div className="relative h-full flex flex-col justify-end p-6 text-white">
              <div className="mb-2 flex items-center">
                <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full mr-2">
                  Featured
                </span>
                <div className="flex items-center text-amber-400">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="ml-1 text-sm">{book.avgRating.toFixed(1)}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1">{book.title}</h3>
              <p className="text-gray-300 mb-3">by {book.author}</p>
              <p className="text-gray-300 line-clamp-2 mb-2">{book.description}</p>
              <div className="mt-auto flex justify-between items-center">
                <span className="text-sm font-medium text-gray-300">
                  {book.genre.slice(0, 2).join(' • ')}
                </span>
                {isLoggedIn && (
                  <button 
                    onClick={handleSaveToggle}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition duration-200"
                  >
                    {saved ? (
                      <BookmarkCheck className="h-5 w-5 text-amber-400" />
                    ) : (
                      <BookmarkPlus className="h-5 w-5 text-white" />
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="group relative bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/books/${book.id}`} className="block">
        {/* Cover Image */}
        <div className="relative h-64 overflow-hidden">
          <img 
            src={book.cover} 
            alt={book.title} 
            className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
          />
          {/* Rating Badge */}
          <div className="absolute top-2 right-2 bg-white/90 text-blue-900 text-sm font-bold px-2 py-1 rounded-full flex items-center">
            <Star className="h-4 w-4 text-amber-500 fill-current mr-1" />
            {book.avgRating.toFixed(1)}
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">{book.title}</h3>
          <p className="text-gray-600 mb-2">by {book.author}</p>
          <div className="flex flex-wrap gap-1 mb-3">
            {book.genre.slice(0, 2).map((genre, index) => (
              <span 
                key={index} 
                className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-900 rounded-full"
              >
                {genre}
              </span>
            ))}
          </div>
          <p className="text-gray-700 text-sm line-clamp-2 mb-3">{book.description}</p>
          
          {/* Actions */}
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-500">{book.published.substring(0, 4)}</span>
            {isLoggedIn && (
              <button 
                onClick={handleSaveToggle}
                className="p-1.5 rounded-full hover:bg-gray-100 transition duration-200"
              >
                {saved ? (
                  <BookmarkCheck className="h-5 w-5 text-amber-500" />
                ) : (
                  <BookmarkPlus className="h-5 w-5 text-gray-400 hover:text-blue-900" />
                )}
              </button>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BookCard;