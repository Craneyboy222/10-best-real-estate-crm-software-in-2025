import React from 'react';

interface ReviewProps {
  user: string;
  rating: number;
  content: string;
}

const Review: React.FC<ReviewProps> = ({ user, rating, content }) => {
  return (
    <div className="p-4 border rounded shadow-sm">
      <div className="flex items-center mb-2">
        <span className="font-semibold mr-2">{user}</span>
        <span>{'⭐'.repeat(rating)}</span>
      </div>
      <p>{content}</p>
    </div>
  );
};

export default Review;