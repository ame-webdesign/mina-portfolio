"use client";

import { useEffect, useState } from "react";

const slides = [
  { src: "/cafelumi.webp", title: "CAFE LUMIÈRE" },
  { src: "/slider-construction.webp", title: "工事・設備系サイト" },
  { src: "/slider-wine.webp", title: "ワイン＆マカロンサイト" },
  { src: "/slider-fitness.webp", title: "パーソナルトレーニングサイト" },
  { src: "/slider-ocean.webp", title: "海・空のサイト" },
  { src: "/slider-washoku.webp", title: "和食ダイニングサイト" },
  { src: "/slider-nature.webp", title: "ナチュラル・ライフスタイルサイト" },
] as const;

const firstChangeDelay = 6850;
const slideInterval = 4700;

export function ScreenSlider() {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const advance = () => {
      setCurrent((activeIndex) => {
        setPrevious(activeIndex);
        return (activeIndex + 1) % slides.length;
      });
    };

    const startId = window.setTimeout(() => {
      advance();
      intervalId = setInterval(advance, slideInterval);
    }, firstChangeDelay);

    return () => {
      window.clearTimeout(startId);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let preloadId: number | undefined;

    const preloadSequentially = async () => {
      for (const slide of slides.slice(1)) {
        if (cancelled) return;
        await new Promise<void>((resolve) => {
          const image = new Image();
          image.onload = image.onerror = () => resolve();
          image.src = slide.src;
        });
      }
    };

    preloadId = window.setTimeout(preloadSequentially, 500);
    return () => {
      cancelled = true;
      if (preloadId) window.clearTimeout(preloadId);
    };
  }, []);

  return (
    <div className="screen-slider" role="img" aria-label={`${slides[current].title}のWebサイトデザイン`}>
      {slides.map((slide, index) => {
        const state = index === current ? "is-current" : index === previous ? "is-previous" : "is-queued";
        if (state === "is-queued") return null;
        return <img className={`screen-slide ${state}`} src={slide.src} alt="" aria-hidden="true" key={slide.src} decoding="async" fetchPriority={index === 0 ? "high" : "auto"} />;
      })}
    </div>
  );
}
