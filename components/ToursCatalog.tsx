"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { JOURNEYS, type JourneyCategory } from "@/lib/data";
import { SmoothImage } from "@/components/SmoothImage";
import { cn } from "@/lib/utils";

type FilterValue = "all" | JourneyCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: `Tất cả (${JOURNEYS.length})` },
  { value: "lake", label: "Hồ & Ngoại ô" },
  { value: "coast", label: "Ven biển" },
  { value: "forest", label: "Rừng xanh" },
];

export function ToursCatalog() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered =
    filter === "all"
      ? JOURNEYS
      : JOURNEYS.filter((j) => j.category === filter);

  return (
    <div>
      {/* Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-outline-variant/40">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-sm uppercase text-primary">
            DANH SÁCH HÀNH TRÌNH
          </span>
          <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
            Bảy cung đường tiêu biểu của Thanh Bình.
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Lọc hành trình theo địa hình"
        >
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "px-4 py-2 rounded-sm font-label text-label-lg uppercase transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  active
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant bg-surface text-on-surface-variant hover:border-primary hover:text-primary"
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating Horizontal 50/50 Journey List matching tours.html */}
      <div id="tour-list" className="flex flex-col divide-y divide-outline-variant/40">
        <AnimatePresence mode="popLayout">
          {filtered.map((journey, index) => {
            const reverse = index % 2 === 1;
            return (
              <motion.article
                key={journey.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="tour-item py-10 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <Link
                  href={`/hanh-trinh/${journey.slug}`}
                  className={cn(
                    "relative lg:col-span-6 overflow-hidden rounded-sm h-72 sm:h-[360px] bg-surface block group",
                    reverse && "lg:order-2"
                  )}
                >
                  <SmoothImage
                    src={journey.heroImage}
                    alt={journey.heroAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
                  />
                </Link>

                <div
                  className={cn(
                    "lg:col-span-6 flex flex-col gap-5",
                    reverse && "lg:order-1"
                  )}
                >
                  <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                    {journey.badge}
                  </span>
                  <h3 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface">
                    <Link
                      href={`/hanh-trinh/${journey.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {journey.title}
                    </Link>
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {journey.description}
                  </p>

                  <dl className="grid grid-cols-3 gap-2.5 sm:gap-4 py-3.5 sm:py-4 border-y border-outline-variant/40">
                    <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0">
                      <dt className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant whitespace-nowrap">
                        Địa điểm
                      </dt>
                      <dd className="font-title text-body-sm font-semibold sm:text-title-md text-on-surface">
                        {journey.locationShort}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0">
                      <dt className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant whitespace-nowrap">
                        Quãng đường
                      </dt>
                      <dd className="font-title text-body-sm font-semibold sm:text-title-md text-on-surface tabular-nums">
                        {journey.distance}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0">
                      <dt className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant whitespace-nowrap">
                        Nhịp độ
                      </dt>
                      <dd className="font-title text-body-sm font-semibold sm:text-title-md text-on-surface">
                        {journey.paceLabel}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <Link
                      href={`/hanh-trinh/${journey.slug}`}
                      className="group btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span>CHI TIẾT</span>
                      <ArrowRight
                        className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
