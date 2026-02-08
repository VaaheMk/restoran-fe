"use client";
import styles from "./HomeSlider.module.css";
import { useState, useEffect } from "react";

export default function HomeSlider({ data }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const next = () => {
    setCurrentSlide((prev) => (prev === data.length - 1 ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentSlide((prev) => (prev === 0 ? data.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === data.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [data.length]);

  return (
    <div className={styles.Slider}>
      {data.map((elem, index) => (
        <div
          key={elem.id}
          className={`${styles.slide} ${
            currentSlide === index ? styles.active : ""
          }`}
          style={{
            backgroundImage: `url(${elem.image?.startsWith("/") ? elem.image : "/" + elem.image})`,
          }}
        >
          <h1>{elem.title}</h1>
          <p>{elem.description}</p>

          {elem.button && <button className={styles.btn}>{elem.button}</button>}
        </div>
      ))}

      <div className={styles.arrowBtns}>
        <img
          onClick={prev}
          src="/images/homepage/slider/arrow-left.svg"
          alt="arrow-left"
        />
        <img
          onClick={next}
          src="/images/homepage/slider/arrow-right.svg"
          alt="arrow-right"
        />
      </div>

      <div className={styles.controls}>
        {data.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={currentSlide === index ? styles.active : ""}
          />
        ))}
      </div>
    </div>
  );
}
