import React, { useState } from 'react';
//import './assets/carousel.css'
import './carousel.css'



const images = [
  'https://picsum.photos/id/1015/800/400',
  'https://picsum.photos/id/1016/800/400',
  'https://picsum.photos/id/1018/800/400',
  'https://picsum.photos/id/1015/800/400',
];

const Carousel = () => {

  

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (

    <div className="carousel-container">
      <img src={images[currentIndex]} alt={`Slide ${currentIndex}`} className="carousel-image" />
      <button onClick={goToPrevious} className="carousel-button prev">
        Previous
      </button>
      <button onClick={goToNext} className="carousel-button next">
        Next
      </button>
    </div>
  );
};

export default Carousel;
