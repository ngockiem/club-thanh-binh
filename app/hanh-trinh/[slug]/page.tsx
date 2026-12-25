import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bike,
  Bus,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import { getJourneyBySlug, JOURNEYS, type LogisticsCard } from "@/lib/data";
import { SmoothImage } from "@/components/SmoothImage";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

interface JourneyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return JOURNEYS.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: JourneyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const journey = getJourneyBySlug(slug);
  if (!journey) {
    return { title: "Không tìm thấy hành trình" };
  }
  return {
    title: journey.title,
    description: journey.description,
    openGraph: {
      title: `${journey.title} — CLB Đạp xe Thanh Bình`,
      description: journey.description,
      images: [{ url: journey.heroImage, width: 1200, height: 896, alt: journey.heroAlt }],
    },
  };
}

function LogisticsIcon({ icon }: { icon: LogisticsCard["icon"] }) {
  switch (icon) {
    case "bus":
      return <Bus className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />;
    case "bike":
      return <Bike className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />;
    case "clock":
      return <Clock className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />;
    case "mapPin":
      return <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />;
  }
}

export default async function JourneyDetailPage({
  params,
}: JourneyDetailPageProps) {
  const { slug } = await params;
  const journey = getJourneyBySlug(slug);

  if (!journey) {
    notFound();
  }

  return (
    <>
      {/* 1. HERO & ROUTE ATTRIBUTES */}
      <section className="w-full px-6 md:px-10 pt-10 md:pt-14 pb-16 md:pb-20">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-8">
          <Link
            href="/hanh-trinh"
            className="inline-flex items-center gap-2 font-label text-label-sm uppercase text-on-surface-variant hover:text-primary transition-colors self-start"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>QUAY LẠI DANH SÁCH HÀNH TRÌNH</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                {journey.badge}
              </span>
              <h1 className="font-editorial text-editorial-lg-mobile md:text-editorial-lg text-on-surface text-balance">
                {journey.title}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {journey.description}
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-sm h-64 sm:h-96 lg:h-[460px] bg-surface-container-low">
            <SmoothImage
              src={journey.heroImage}
              alt={journey.heroAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>

          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-10 py-5 sm:py-6 border-y border-outline-variant/40">
            <div className="flex flex-col gap-1">
              <dt className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
                ĐỊA ĐIỂM
              </dt>
              <dd className="font-headline text-title-md sm:text-headline-sm text-on-surface">
                {journey.locationShort}
              </dd>
              <dd className="font-body text-body-sm text-on-surface-variant">
                {journey.locationFull}
              </dd>
            </div>

            <div className="flex flex-col gap-1">
              <dt className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
                QUÃNG ĐƯỜNG
              </dt>
              <dd className="font-headline text-title-md sm:text-headline-sm text-on-surface tabular-nums">
                {journey.distance}
              </dd>
              <dd className="font-body text-body-sm text-on-surface-variant">
                {journey.distanceNote}
              </dd>
            </div>

            <div className="flex flex-col gap-1">
              <dt className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
                NHỊP ĐỘ
              </dt>
              <dd className="font-headline text-title-md sm:text-headline-sm text-on-surface tabular-nums">
                {journey.pace}
              </dd>
              <dd className="font-body text-body-sm text-on-surface-variant">
                {journey.timeWindow}
              </dd>
            </div>

            <div className="flex flex-col gap-1">
              <dt className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
                ĐỊA HÌNH
              </dt>
              <dd className="font-headline text-title-md sm:text-headline-sm text-on-surface">
                {journey.terrain}
              </dd>
              <dd className="font-body text-body-sm text-on-surface-variant">
                {journey.terrainNote}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. 2D ROUTE MAP & 4 STAGES */}
      <section className="w-full px-6 md:px-10 py-16 md:py-24 border-t border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Intro & 2D Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-primary">
                LỘ TRÌNH CHI TIẾT
              </span>
              <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
                {journey.routeIntroTitle}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {journey.routeIntroDesc}
              </p>
            </div>

            <figure className="flex flex-col gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-outline-variant/50 bg-surface-container-low">
                <SmoothImage
                  src={journey.mapImage}
                  alt={journey.mapAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover"
                />
              </div>
              <figcaption className="font-body text-body-sm text-on-surface-variant flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span>{journey.mapCaption}</span>
                <span className="font-label text-label-sm uppercase text-primary tabular-nums shrink-0">
                  {journey.mapTag}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right: 4 Structured Stages */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-outline-variant/40 border-y border-outline-variant/40">
            {journey.stages.map((stage) => (
              <article
                key={stage.label}
                className="py-7 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8"
              >
                <span className="font-label text-label-sm uppercase text-primary tabular-nums shrink-0 sm:w-44">
                  {stage.label}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {stage.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {stage.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LOGISTICS & PACKING CHECKLIST */}
      <section className="w-full px-6 md:px-10 py-16 md:py-24 bg-surface-container-low border-t border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-8 border-b border-outline-variant/40">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-primary">
                {journey.logisticsSectionLabel}
              </span>
              <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
                {journey.logisticsSectionTitle}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {journey.logisticsSectionDesc}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {journey.logistics.map((card) => (
              <article
                key={card.label}
                className="bg-surface rounded-sm border border-outline-variant/40 p-6 md:p-7 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-outline-variant/40">
                  <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                    {card.label}
                  </span>
                  <LogisticsIcon icon={card.icon} />
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {card.title}
                </h3>
                <dl className="flex flex-col gap-2.5 font-body text-body-sm">
                  {card.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4"
                    >
                      <dt className="text-on-surface-variant shrink-0">{row.label}</dt>
                      <dd className="text-on-surface font-medium sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          {/* Packing Checklist */}
          <div className="pt-8 border-t border-outline-variant/40 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-primary">
                HÀNH TRANG CÁ NHÂN
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Cần chuẩn bị gì cho chuyến đi?
              </h3>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 font-body text-body-md text-on-surface-variant">
              {journey.packingList.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. FINAL CTA */}
      <FinalCtaBanner
        secondaryHref="/hanh-trinh"
        secondaryLabel="XEM CÁC HÀNH TRÌNH KHÁC"
      />
    </>
  );
}
