"use client";

import { useCallback } from "react";
import { DotButton, useDotButton } from "./CarouselDotButton";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import styles from "./carousel.module.css";

// 滑鼠移入時暫停；使用者偏好減少動態效果時不自動播放
const AUTOPLAY_OPTIONS = {
  stopOnInteraction: false,
  stopOnMouseEnter: true,
  breakpoints: { "(prefers-reduced-motion: reduce)": { active: false } },
};

const Carousel = ({ slides, options }) => {
  // Embla Carousel 主體：啟用自動播放並監聽圓點導覽
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [
    Autoplay(AUTOPLAY_OPTIONS),
  ]);

  const onNavButtonClick = useCallback((emblaApi) => {
    emblaApi.plugins().autoplay?.reset();
  }, []);

  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(
    emblaApi,
    onNavButtonClick
  );

  return (
    <div className={styles.embla}>
      <div className={styles.embla__viewport} ref={emblaRef}>
        <ul className={styles.embla__container}>
          {slides.map((slide, index) => (
            <li className={styles.embla__slide} key={index}>
              {slide}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.embla__controls}>
        <div className={styles.embla__dots}>
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              aria-label={`前往第 ${index + 1} 組文章`}
              aria-pressed={index === selectedIndex}
              onClick={() => onDotButtonClick(index)}
              className={`${styles["embla__dot"]} ${
                index === selectedIndex ? styles["embla__dot--selected"] : ""
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
