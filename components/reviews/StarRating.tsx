import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: 'small' | 'medium' | 'large';
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ 
  rating, 
  size = 'medium',
  interactive = false,
  onChange 
}) => {
  const totalStars = 5;
  
  // Define star size based on the size prop
  const starSizes = {
    small: 'h-4 w-4',
    medium: 'h-5 w-5',
    large: 'h-6 w-6'
  };
  
  const starSize = starSizes[size];
  
  // Handle click on a star
  const handleClick = (selectedRating: number) => {
    if (interactive && onChange) {
      onChange(selectedRating);
    }
  };
  
  // Handle hover on a star
  const handleHover = (hoveredRating: number) => {
    if (interactive && onChange) {
      // You could implement a preview effect here
    }
  };

  return (
    <div className="flex">
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= rating;
        
        return (
          <button
            key={index}
            type="button"
            onClick={() => handleClick(starValue)}
            onMouseEnter={() => handleHover(starValue)}
            className={`${interactive ? 'cursor-pointer' : 'cursor-default'} p-0.5 focus:outline-none`}
            aria-label={`${starValue} star${starValue !== 1 ? 's' : ''}`}
            disabled={!interactive}
          >
            <Star 
              className={`${starSize} ${
                isFilled 
                  ? 'text-amber-500 fill-current' 
                  : 'text-gray-300'
              } transition duration-150`} 
            />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;