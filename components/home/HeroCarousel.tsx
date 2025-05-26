import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Book } from '../../contexts/BookContext';

interface HeroCarouselProps {
  books: Book[];
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ books }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Auto-advance the carousel every 5 seconds
  useEffect(() => {
    if (books.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % books.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [books.length]);
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % books.length);
  };
  
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + books.length) % books.length);
  };
  
  if (books.length === 0) {
    return null; // Don't render if no books
  }
  
  const currentBook = books[currentIndex];

  return (
    <div className="relative h-[500px] bg-blue-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={currentBook.cover} 
          alt={currentBook.title} 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/70"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10 h-full flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="text-white">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              {currentBook.title}
            </h1>
            <p className="text-xl text-blue-200 mb-2">by {currentBook.author}</p>
            
            <div className="flex items-center mb-4">
              <div className="flex items-center text-amber-400 mr-3">
                <Star className="h-5 w-5 fill-current" />
                <span className="ml-1 font-medium">{currentBook.avgRating.toFixed(1)}</span>
              </div>
              <span className="text-blue-200">
                {currentBook.genre.slice(0, 2).join(' • ')}
              </span>
            </div>
            
            <p className="text-blue-100 mb-6 line-clamp-3 md:line-clamp-4">
              {currentBook.description}
            </p>
            
            <div className="flex flex-wrap gap-3">
              <Link 
                to={`/books/${currentBook.id}`}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition duration-200"
              >
                Read More
              </Link>
              <Link 
                to="/books"
                className="px-6 py-3 bg-transparent border border-white text-white font-medium rounded-lg hover:bg-white/10 transition duration-200"
              >
                Browse Books
              </Link>
            </div>
            
            {/* Carousel Indicators */}
            <div className="hidden md:flex items-center mt-8 space-x-2">
              {books.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'w-8 bg-amber-500' 
                      : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
          
          {/* Book Cover (visible on medium screens and up) */}
          <div className="hidden md:block">
            <div className="relative">
              <img 
                src={currentBook.cover} 
                alt={currentBook.title} 
                className="w-64 h-96 object-cover rounded-lg mx-auto shadow-2xl transform -rotate-3 transition-all duration-500 hover:rotate-0"
              />
              <div className="absolute inset-0 rounded-lg shadow-inner"></div>
            </div>
          </div>
        </div>
        
        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition duration-200 z-20"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition duration-200 z-20"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default HeroCarousel;