import React, { useRef, useState } from "react";
import styles from "./BlogPages.module.css";

export default function SlideCarousel({ slides }) {
  const scrollerRef = useRef(null);
  const [index, setIndex] = useState(0);

  const goTo = (nextIndex) => {
    const el = scrollerRef.current;
    const clamped = Math.max(0, Math.min(slides.length - 1, nextIndex));
    setIndex(clamped);
    if (!el || typeof el.scrollTo !== "function") return;
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el || !el.clientWidth) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    setIndex((current) => (current === next ? current : next));
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  return (
    <section
      className={styles.carousel}
      aria-roledescription="carousel"
      aria-label={`${slides.length}-slide summary of this article`}
      onKeyDown={onKeyDown}
    >
      <div
        className={styles.carouselViewport}
        ref={scrollerRef}
        onScroll={onScroll}
        tabIndex={0}
      >
        {slides.map((slide, slideIndex) => (
          <figure className={styles.carouselSlide} key={slide.src}>
            <img
              src={slide.src}
              alt={slide.alt}
              width={1080}
              height={1080}
              loading={slideIndex === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          </figure>
        ))}
      </div>
      <div className={styles.carouselControls}>
        <button
          type="button"
          className={styles.carouselButton}
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Previous slide"
        >
          Previous
        </button>
        <p className={styles.carouselCounter} aria-live="polite">
          {index + 1} / {slides.length}
        </p>
        <button
          type="button"
          className={styles.carouselButton}
          onClick={() => goTo(index + 1)}
          disabled={index === slides.length - 1}
          aria-label="Next slide"
        >
          Next
        </button>
      </div>
    </section>
  );
}
