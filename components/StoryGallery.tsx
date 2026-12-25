"use client";

import { useEffect, useState } from "react";
import { STORY_COLUMNS } from "@/lib/data";
import { SmoothImage } from "@/components/SmoothImage";
import { cn } from "@/lib/utils";

export function StoryGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORY_COLUMNS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex flex-row gap-3 h-[360px] sm:h-[480px] w-full"
    >
      {STORY_COLUMNS.map((col) => {
        const expanded = col.index === activeIndex;
        return (
          <div
            key={col.code}
            role="button"
            tabIndex={0}
            aria-label={col.ariaLabel}
            aria-pressed={expanded}
            onClick={() => setActiveIndex(col.index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(col.index);
              }
            }}
            className={cn(
              "story-col relative overflow-hidden rounded-sm cursor-pointer bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              expanded && "is-expanded"
            )}
          >
            <div className="story-col-img-wrap">
              <SmoothImage
                src={col.image}
                alt={col.alt}
                fill
                sizes="(max-width: 640px) 240px, 460px"
                className="object-cover"
              />
            </div>
            <div
              className="absolute inset-0 bg-gradient-to-t from-on-primary-container/90 via-on-primary-container/30 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="story-col-caption absolute bottom-5 left-4 sm:left-5 w-[190px] sm:w-[280px] pointer-events-none">
              <span className="font-label text-label-sm uppercase text-on-primary block mb-1">
                {col.code}
              </span>
              <p className="font-headline text-headline-sm text-on-primary">
                {col.title}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
