import React, { useState, useEffect } from "react";
import "./slider.css";

const slides = [
  {
    id: 1,
    image: "https://th.bing.com/th/id/OIP.PY5zQl0PhEtHkwXxfS-lNQHaHa?w=193&h=192&c=7&r=0&o=7&cb=12&dpr=1.1&pid=1.7&rm=3",
    title: "Exclusive Deals",
    caption: "Get the best discounts on your favorite food!"
  },
  {
    id: 2,
    image: "https://www.wasabiko.com/wp-content/uploads/2023/02/Wasabiko-Sushi-Poke-Manassas-Virginia-Web-Menu-Header-Platter.jpg",
    title: "New Arrivals",
    caption: "Check out the latest food now in stock."
  },
  {
    id: 3,
    image: "https://tse3.mm.bing.net/th/id/OIP.nOWf5KBiVWOC_DzU5bSw8QHaEr?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Best Sellers",
    caption: "Eat the most popular and top-rated food."
  }
];

const Slider: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((current + 1) % slides.length);
  const prevSlide = () => setCurrent((current - 1 + slides.length) % slides.length);

  return (
    <div className="slider">
      {slides.map((slide, index) => (
        <div
          className={`slide ${index === current ? "active" : ""}`}
          key={slide.id}
        >
          <img src={slide.image} alt={slide.title} />
          <div className="slide-content">
            <h2>{slide.title}</h2>
            <p>{slide.caption}</p>
          </div>
        </div>
      ))}

      <button className="prev" onClick={prevSlide}>‹</button>
      <button className="next" onClick={nextSlide}>›</button>

      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Slider;
