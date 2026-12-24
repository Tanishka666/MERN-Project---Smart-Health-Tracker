import React, { useEffect, useState } from "react";


const slides = [
  {
    tag: "MINDFULNESS",
    title: "Pause. Breathe. Reset.",
    description:
      "Take a moment away from your busy routine. Slow your breathing, relax your shoulders, and give your mind a little space.",
    tip: "Try taking five slow, comfortable breaths.",
    theme: "breathing",
    symbol: "☁",
    number: "01"
  },
  {
    tag: "BETTER SLEEP",
    title: "Rest & Recharge.",
    description:
      "A consistent bedtime routine can help your body prepare for rest. Give yourself time to unwind before going to bed.",
    tip: "Try keeping a regular sleep and wake-up time.",
    theme: "sleep",
    symbol: "☾",
    number: "02"
  },
  {
    tag: "DAILY MOVEMENT",
    title: "Move with Care.",
    description:
      "Small movements throughout the day can help you feel refreshed. Take a break from sitting and move at a comfortable pace.",
    tip: "Try a gentle stretch or a short walk.",
    theme: "movement",
    symbol: "✳",
    number: "03"
  }
];

function WellnessCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 20000);

    return () => clearInterval(timer);
  }, [paused, activeIndex]);

  const previousSlide = () => {
    setActiveIndex((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveIndex((current) =>
      (current + 1) % slides.length
    );
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setPaused(false);
    }
  };

  return (
    <section
      className="wellness-carousel"
      aria-label="Wellness tips carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={handleBlur}
    >
      <div
        className="wellness-track"
        style={{
          transform: `translateX(-${activeIndex * 100}%)`
        }}
      >
        {slides.map((slide, index) => (
          <article
            className={`wellness-slide ${slide.theme}`}
            key={slide.number}
            aria-hidden={activeIndex !== index}
          >
            <div className="wellness-content">
              <span className="wellness-tag">{slide.tag}</span>

              <span className="wellness-number">{slide.number}</span>

              <h2>{slide.title}</h2>

              <p className="wellness-description">
                {slide.description}
              </p>

              <div className="wellness-tip">
                <span>✦</span>
                <p>{slide.tip}</p>
              </div>
            </div>

            <div className="wellness-art">
              <div className="wellness-orbit orbit-one"></div>
              <div className="wellness-orbit orbit-two"></div>
              <div className="wellness-art-circle">
                {slide.symbol}
              </div>
              <span className="wellness-spark spark-one">✦</span>
              <span className="wellness-spark spark-two">✧</span>
              <span className="wellness-spark spark-three">·</span>
            </div>
          </article>
        ))}
      </div>

      <div className="wellness-controls">
        <div className="wellness-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.number}
              className={`wellness-dot ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>

        <div className="wellness-arrows">
          <button
            onClick={previousSlide}
            aria-label="Previous slide"
          >
            ‹
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export default WellnessCarousel;
