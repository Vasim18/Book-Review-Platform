import React from 'react';
import { ThumbsUp, ThumbsDown, Trash2 } from 'lucide-react';
import { Review } from '../../contexts/ReviewContext';
import { useUser } from '../../contexts/UserContext';
import StarRating from './StarRating';

interface ReviewItemProps {
  review: Review;
  onLike: (id: string) => void;
  onDislike: (id: string) => void;
  onDelete: (id: string) => void;
}

const ReviewItem: React.FC<ReviewItemProps> = ({ review, onLike, onDislike, onDelete }) => {
  const { currentUser } = useUser();
  const isOwner = currentUser?.id === review.userId;
  
  // Format date
  const formattedDate = new Date(review.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="border border-gray-200 rounded-lg p-4 mb-4">
      <div className="flex justify-between">
        <div className="flex items-start">
          <img 
            src={review.userAvatar} 
            alt={review.userName} 
            className="h-10 w-10 rounded-full object-cover mr-3"
          />
          <div>
            <h4 className="font-semibold text-gray-900">{review.userName}</h4>
            <div className="flex items-center mt-1">
              <StarRating rating={review.rating} size="small" />
              <span className="text-sm text-gray-500 ml-2">{formattedDate}</span>
            </div>
          </div>
        </div>
        {isOwner && (
          <button 
            onClick={() => onDelete(review.id)}
            className="text-gray-400 hover:text-red-500 transition duration-200"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="mt-3">
        <p className="text-gray-700">{review.text}</p>
      </div>

      <div className="mt-4 flex items-center text-sm text-gray-500">
        <button 
          onClick={() => onLike(review.id)}
          className={`flex items-center mr-4 ${
            review.userLiked 
              ? 'text-blue-900 font-medium' 
              : 'text-gray-500 hover:text-blue-900'
          } transition duration-200`}
        >
          <ThumbsUp className={`h-4 w-4 mr-1 ${review.userLiked ? 'fill-current' : ''}`} />
          <span>{review.likes}</span>
        </button>
        <button 
          onClick={() => onDislike(review.id)}
          className={`flex items-center ${
            review.userDisliked 
              ? 'text-red-500 font-medium' 
              : 'text-gray-500 hover:text-red-500'
          } transition duration-200`}
        >
          <ThumbsDown className={`h-4 w-4 mr-1 ${review.userDisliked ? 'fill-current' : ''}`} />
          <span>{review.dislikes}</span>
        </button>
      </div>
    </div>
  );
};

export default ReviewItem;