"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PAST_JOURNEYS } from "@/lib/data";
import { SmoothImage } from "@/components/SmoothImage";
import { cn } from "@/lib/utils";

export function PastJourneys() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PAST_JOURNEYS[activeIndex];

  return (
    <div className="flex flex-col">
      {/* Panoramic Showcase Frame */}
      <div className="relative overflow-hidden rounded-sm h-64 sm:h-[380px] lg:h-[460px] bg-surface-container-low">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0.25, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full"
          >
            <SmoothImage
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3-Column Editorial Metadata & Story Bar */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.meta}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 py-6 border-b border-outline-variant/40 items-start"
        >
          <div className="lg:col-span-5 flex flex-col gap-1.5">
            <span className="font-label text-label-sm uppercase text-primary tabular-nums">
              {current.meta}
            </span>
            <h3 className="font-headline text-headline-sm text-on-surface">
              {current.title}
            </h3>
          </div>
          <p className="lg:col-span-5 font-body text-body-md text-on-surface-variant text-pretty">
            {current.desc}
          </p>
          <div className="lg:col-span-2 flex lg:justify-end">
            <span className="font-label text-label-sm uppercase text-on-surface tabular-nums">
              {current.stats}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 3-Column Interactive Timeline Selector Strip */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6"
        role="tablist"
        aria-label="Lưu trữ hành trình theo năm"
      >
        {PAST_JOURNEYS.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.tabCode}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className="group text-left flex flex-col gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <div
                className={cn(
                  "w-full h-1 transition-colors duration-200",
                  active
                    ? "bg-primary"
                    : "bg-outline-variant/40 group-hover:bg-primary/50"
                )}
              />
              <div className="flex items-start gap-4">
                <div className="relative w-24 h-16 shrink-0 overflow-hidden rounded-sm bg-surface-container-low">
                  <SmoothImage
                    src={item.src}
                    alt={item.tabTitle}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <span
                    className={cn(
                      "font-label text-label-sm uppercase tabular-nums transition-colors",
                      active ? "text-primary" : "text-on-surface-variant"
                    )}
                  >
                    {item.tabCode}
                  </span>
                  <span className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors">
                    {item.tabTitle}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {item.tabSub}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
