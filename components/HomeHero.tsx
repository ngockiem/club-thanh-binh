"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/data";
import { cn } from "@/lib/utils";

const CYCLIST_POSITIONS = ["6px", "62px", "118px"];

export function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [preloadRest, setPreloadRest] = useState(false);

  const goTo = useCallback((idx: number) => {
    const total = HERO_SLIDES.length;
    setPreloadRest(true);
    setActiveIndex(((idx % total) + total) % total);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setPreloadRest(true), 800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setPreloadRest(true);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="trang-chu"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative w-full h-[580px] sm:h-[680px] lg:h-[900px] overflow-hidden bg-on-primary-container"
    >
      {/* Stacked Slides with Gentle Zoom-Out Transition */}
      {HERO_SLIDES.map((slide, i) => {
        const shouldMount = i === 0 || preloadRest || i === activeIndex;
        if (!shouldMount) return null;
        return (
          <div
            key={slide.src}
            className={cn(
              "hero-slide-img absolute inset-0 w-full h-full",
              i === activeIndex && "is-active"
            )}
            aria-hidden={i !== activeIndex}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              quality={i === 0 ? 84 : 80}
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              decoding={i === 0 ? "sync" : "async"}
              fetchPriority={i === 0 ? "high" : "low"}
              referrerPolicy="no-referrer"
              className="object-cover object-center"
            />
          </div>
        );
      })}

      {/* Desktop Left-to-Right Forest Scrim so text sits cleanly on the left while road, cyclists & landscape stay crisp */}
      <div
        className="hidden md:block absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(90deg, rgba(14, 55, 38, 0.88) 0%, rgba(14, 55, 38, 0.72) 34%, rgba(14, 55, 38, 0.16) 56%, rgba(14, 55, 38, 0) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Mobile Scrim for Full-Width Readability while keeping upper focal subject clear */}
      <div
        className="md:hidden absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(14, 55, 38, 0.12) 0%, rgba(14, 55, 38, 0.42) 46%, rgba(14, 55, 38, 0.88) 76%, rgba(14, 55, 38, 0.95) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto h-full px-6 md:px-10 py-12 md:py-16 flex flex-col justify-end md:justify-center">
        <div className="max-w-lg flex flex-col gap-5">
          <span className="font-label text-label-sm uppercase text-on-primary tracking-widest">
            CLB ĐẠP XE THANH BÌNH · ĐẠP XE &amp; PHONG CÁCH SỐNG
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-primary text-balance">
            ĐẠP XE CÙNG NHAU. KHÁM PHÁ MUÔN NƠI.
          </h1>
          <p className="font-body text-body-lg text-on-primary max-w-md text-pretty">
            Cùng nhau rèn luyện sức khỏe, khám phá những cung đường mới và lưu giữ những khoảnh khắc đáng nhớ.
          </p>
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#tour-dap-xe"
              className="group btn-shine inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-surface-container-lowest text-primary font-label text-label-lg uppercase hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-container-lowest"
            >
              <span>KHÁM PHÁ CÁC TOUR</span>
              <ArrowRight
                className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <Link
              href="/ve-chung-toi"
              className="btn-outline-anim inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-surface-container-lowest/80 bg-on-primary-container/50 text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container/80 hover:border-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-container-lowest"
            >
              <span>TÌM HIỂU VỀ CLB</span>
            </Link>
          </div>
        </div>

        {/* Compact 2D Running Cyclist + 3-Line Slide Pagination (exact desktop bottom-right placement) */}
        <div className="mt-6 md:mt-0 md:absolute md:bottom-8 md:right-10 self-start drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]">
          <div className="relative w-[156px] h-7" aria-hidden="true">
            <div
              className="absolute bottom-0 w-8 h-6"
              style={{
                left: CYCLIST_POSITIONS[activeIndex] ?? CYCLIST_POSITIONS[0],
                transition: "left 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <svg
                viewBox="0 0 48 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <g className="hero-bike-wheel">
                  <circle cx="11" cy="24" r="6.5" stroke="#F6F5EF" strokeWidth="1.5" />
                  <circle cx="11" cy="24" r="1.2" fill="#D9E1D2" />
                  <line x1="11" y1="17.8" x2="11" y2="30.2" stroke="#D9E1D2" strokeWidth="0.75" opacity="0.65" />
                  <line x1="4.8" y1="24" x2="17.2" y2="24" stroke="#D9E1D2" strokeWidth="0.75" opacity="0.65" />
                </g>
                <g className="hero-bike-wheel">
                  <circle cx="37" cy="24" r="6.5" stroke="#F6F5EF" strokeWidth="1.5" />
                  <circle cx="37" cy="24" r="1.2" fill="#D9E1D2" />
                  <line x1="37" y1="17.8" x2="37" y2="30.2" stroke="#D9E1D2" strokeWidth="0.75" opacity="0.65" />
                  <line x1="30.8" y1="24" x2="43.2" y2="24" stroke="#D9E1D2" strokeWidth="0.75" opacity="0.65" />
                </g>
                <path d="M11 24 L21 24 L29 14.5 L17.5 14.5 Z" stroke="#F6F5EF" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M29 14.5 L37 24" stroke="#F6F5EF" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M17.5 14.5 L16 11.5 L19.5 11.5" stroke="#D9E1D2" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M29 14.5 L32 12 C34 12 34.5 14 32.5 14.8" stroke="#D9E1D2" strokeWidth="1.4" strokeLinecap="round" />
                <g className="hero-bike-rider">
                  <path d="M18.5 11.5 C21 8 26 7.5 29.5 9.8 L32 12.2" stroke="#F6F5EF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="30.8" cy="6.2" r="2.3" fill="#F6F5EF" />
                  <path d="M28.2 5.8 C29 3.6 33 3.6 33.8 6.2 Z" fill="#D9E1D2" />
                  <path d="M20 12.2 L23.8 18.2 L21 23.5" stroke="#D9E1D2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </svg>
            </div>
          </div>

          <div
            className="w-[156px] grid grid-cols-3 gap-3"
            role="tablist"
            aria-label="Chọn ảnh trình chiếu"
          >
            {HERO_SLIDES.map((slide, i) => {
              const active = i === activeIndex;
              return (
                <button
                  key={slide.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={slide.label}
                  onClick={() => goTo(i)}
                  className="py-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-container-lowest rounded-sm"
                >
                  <span
                    className={cn(
                      "block h-1 w-full rounded-full transition-all duration-300",
                      active
                        ? "bg-on-primary"
                        : "bg-on-primary/35 group-hover:bg-on-primary/70"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
