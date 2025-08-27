import React from 'react';
import { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div aria-label="Image Carousel">
      <button onClick={goToPrevious} aria-label="Previous Image">Prev</button>
      <img src={images[currentIndex]} alt="carousel" className="w-full" />
      <button onClick={goToNext} aria-label="Next Image">Next</button>
    </div>
  );
};

export default Carousel;
