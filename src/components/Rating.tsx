import React from 'react';

interface RatingProps {
  rating: number;
  outOf?: number;
}

const Rating: React.FC<RatingProps> = ({ rating, outOf = 5 }) => {
  const stars = Array.from({ length: outOf }, (_, i) => i < rating ? '★' : '☆');

  return (
    <div aria-label={`Rating: ${rating} out of ${outOf}`}> {stars.join(' ')} </div>
  );
};

export default Rating;
