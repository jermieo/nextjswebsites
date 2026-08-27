"use client";

import { useEffect, useState } from "react";

export default function ServicesSlider({ services = [] }) {
  const slides =
    services.length > 0
      ? services
      : [
          {
            _id: "1",
            title: "Airport Transfer",
            description: "Flight-tracked pickups with roomy luggage space.",
            price: "From ₹799",
            image:
              "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
          },
          {
            _id: "2",
            title: "City Ride",
            description: "Quick AC rides across town with live tracking.",
            price: "From ₹149",
            image:
              "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
          },
          {
            _id: "3",
            title: "Outstation Trip",
            description: "Comfortable intercity travel with transparent rates.",
            price: "From ₹12/km",
            image:
              "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
          },
        ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const go = (dir) => {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  };

  const current = slides[index];

  return (
    <section id="fleet" className="slider-section">
      <div className="section-head">
        <h2>Cab services on the road</h2>
        <p>Swipe through the fleet we dispatch every day.</p>
      </div>

      <div className="slider">
        <div className="slider-stage">
          {slides.map((slide, i) => (
            <article
              key={slide._id || i}
              className={`slide ${i === index ? "active" : ""}`}
              aria-hidden={i !== index}
            >
              <img src={slide.image || slides[0].image} alt={slide.title} />
              <div className="slide-copy">
                <p className="slide-price">{slide.price || "Ask for quote"}</p>
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="slider-controls">
          <button type="button" onClick={() => go(-1)} aria-label="Previous">
            ‹
          </button>
          <div className="slider-dots">
            {slides.map((slide, i) => (
              <button
                key={slide._id || i}
                type="button"
                className={i === index ? "active" : ""}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label="Next">
            ›
          </button>
        </div>

        <p className="slider-caption">
          {index + 1} / {slides.length} — {current?.title}
        </p>
      </div>
    </section>
  );
}
