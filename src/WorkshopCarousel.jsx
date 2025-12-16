import React, { useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1625047509168-a7026f36de04",
  "https://images.unsplash.com/photo-1607860108855-64acf2078ed9",
  "https://images.unsplash.com/photo-1613214149922-f1809c99b414",
  "https://images.unsplash.com/photo-1621905252507-b35492cc74b4"
];

const WorkshopCarousel = () => {
  const [startIndex, setStartIndex] = useState(0);

  const next = () => {
    if (startIndex < images.length - 3) {
      setStartIndex(startIndex + 1);
    }
  };

  const prev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return (
    <div className="workshop-wrapper">
      <h2 className="heading">Choose the Workshop Near You</h2>
      <p className="sub-heading">Schedule a Pickup Today!</p>

      <div className="carousel">
        <button className="nav-btn left" onClick={prev}>‹</button>

        <div className="image-track">
          {images.slice(startIndex, startIndex + 3).map((img, index) => (
            <div className="image-card" key={index}>
              <img src={img} alt="Workshop" />
            </div>
          ))}
        </div>

        <button className="nav-btn right" onClick={next}>›</button>
      </div>
    </div>
  );
};

export default WorkshopCarousel;
