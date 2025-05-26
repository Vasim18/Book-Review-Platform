import React, { useState } from 'react';
import { useUser } from '../../contexts/UserContext';
import StarRating from './StarRating';

interface ReviewFormProps {
  bookId: string;
  onSubmit: (rating: number, text: string) => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ bookId, onSubmit }) => {
  const [rating, setRating] = useState<number>(0);
  const [text, setText] = useState<string>('');
  const [error, setError] = useState<string>('');
  const { isLoggedIn, currentUser } = useUser();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }
    
    if (text.trim().length < 10) {
      setError('Review text must be at least 10 characters');
      return;
    }
    
    // Clear error if validation passes
    setError('');
    
    // Submit the review
    onSubmit(rating, text);
    
    // Reset form
    setRating(0);
    setText('');
  };

  if (!isLoggedIn) {
    return (
      <div className="bg-blue-50 p-4 rounded-lg text-center">
        <p className="text-blue-900">Please sign in to leave a review</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
      <h3 className="font-bold text-lg text-gray-900 mb-4">Write a Review</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Your Rating</label>
          <StarRating 
            rating={rating} 
            size="large" 
            interactive 
            onChange={setRating} 
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="review-text" className="block text-gray-700 mb-2">
            Your Review
          </label>
          <textarea
            id="review-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
            rows={4}
            placeholder="Share your thoughts about this book..."
          ></textarea>
        </div>
        
        {error && (
          <div className="mb-4 text-red-500 text-sm">
            {error}
          </div>
        )}
        
        <button 
          type="submit"
          className="px-4 py-2 bg-blue-900 text-white font-medium rounded-lg hover:bg-blue-800 transition duration-200"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;