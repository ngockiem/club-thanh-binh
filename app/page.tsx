import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_UPCOMING_TOURS } from "@/lib/data";
import { HomeHero } from "@/components/HomeHero";
import { StoryGallery } from "@/components/StoryGallery";
import { PastJourneys } from "@/components/PastJourneys";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import { SmoothImage } from "@/components/SmoothImage";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <HomeHero />

      {/* 2. CLUB STORY SECTION */}
      <section
        id="ve-chung-toi"
        className="w-full px-6 md:px-10 py-16 md:py-24 border-t border-outline-variant/40"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Quote & Narrative */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-sm uppercase text-primary">
              CÂU CHUYỆN CỦA CHÚNG TÔI
            </span>
            <blockquote className="font-editorial text-editorial-lg-mobile md:text-editorial-lg text-on-surface text-balance">
              “Không chỉ là đạp xe. Đó là cách chúng ta{" "}
              <span className="italic text-primary">cảm nhận cuộc sống</span>.”
            </blockquote>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              CLB Đạp xe Thanh Bình là điểm hẹn của những người yêu vận động, thích hít thở bầu không khí trong lành và tìm kiếm niềm vui trên từng vòng quay bánh xe. Không đặt nặng thành tích thi đấu, chúng tôi kết hợp tinh thần rèn luyện thể lực bền bỉ với những chuyến đi chậm rãi để tận hưởng thiên nhiên và tình bạn.
            </p>
            <div className="pt-2 border-t border-outline-variant/40">
              <Link
                href="/ve-chung-toi"
                className="inline-flex items-center gap-2 font-label text-label-lg uppercase text-primary hover:underline pt-2"
              >
                <span>VỀ CHÚNG TÔI →</span>
              </Link>
            </div>
          </div>

          {/* Right 3-Column Expanding Gallery */}
          <div className="lg:col-span-7">
            <StoryGallery />
          </div>
        </div>
      </section>

      {/* 3. UPCOMING TOURS SECTION */}
      <section
        id="tour-dap-xe"
        className="w-full px-6 md:px-10 py-16 md:py-24 border-t border-outline-variant/40 scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col gap-3 pb-8 mb-10 border-b border-outline-variant/40">
            <span className="font-label text-label-sm uppercase text-primary">
              CHUYẾN ĐI SẮP TỚI
            </span>
            <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface">
              Những hành trình đang chờ chúng ta.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-2xl">
              Mỗi cung đường mang đến một trải nghiệm khác nhau. Hãy chọn hành trình phù hợp và cùng CLB khám phá những điều mới mẻ.
            </p>
          </div>

          {/* 3 Horizontal Tour Rows: 30% Info / 70% 3-Column Slanted Photo Strip */}
          <div className="flex flex-col divide-y divide-outline-variant/40">
            {HOME_UPCOMING_TOURS.map((tour) => (
              <article
                key={tour.slug}
                className="group py-10 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-10 items-center"
              >
                {/* 30% Info */}
                <div className="lg:col-span-3 flex flex-col">
                  <span className="font-label text-label-sm uppercase text-primary mb-2">
                    {tour.badge}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface pb-3 border-b border-outline-variant/40">
                    {tour.title}
                  </h3>
                  <dl className="divide-y divide-outline-variant/40 text-body-sm">
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-on-surface-variant shrink-0">Địa điểm</dt>
                      <dd className="text-on-surface text-right">{tour.location}</dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-on-surface-variant shrink-0">Quãng đường</dt>
                      <dd className="text-on-surface tabular-nums text-right">
                        {tour.distance}
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-on-surface-variant shrink-0">Thời gian</dt>
                      <dd className="text-on-surface text-right">{tour.time}</dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-on-surface-variant shrink-0">Độ khó</dt>
                      <dd className="text-on-surface text-right">{tour.difficulty}</dd>
                    </div>
                  </dl>
                  <div className="pt-4 border-t border-outline-variant/40">
                    <Link
                      href={`/hanh-trinh/${tour.slug}`}
                      className="group/link inline-flex items-center gap-1.5 font-label text-label-lg uppercase text-primary transition-colors hover:text-on-primary-container"
                    >
                      <span className="border-b border-transparent group-hover/link:border-primary transition-colors">
                        Xem chi tiết
                      </span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                {/* 70% 3-Column Slanted Photos */}
                <Link
                  href={`/hanh-trinh/${tour.slug}`}
                  aria-label={`Xem hành trình ${tour.title}`}
                  className="lg:col-span-7 relative overflow-hidden rounded-sm h-[240px] sm:h-[320px] lg:h-[340px] block bg-surface-container-low"
                >
                  <div className="flex h-full gap-2 sm:gap-2.5 -mx-8 sm:-mx-10">
                    {tour.images.map((img) => (
                      <div
                        key={img.src}
                        className="flex-1 overflow-hidden skew-x-[-8deg] relative bg-surface-container-low"
                      >
                        <div className="absolute inset-y-0 -inset-x-9 skew-x-[8deg] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04]">
                          <SmoothImage
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="(max-width: 1024px) 45vw, 30vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PAST JOURNEYS SECTION */}
      <section
        id="hanh-trinh"
        className="w-full px-6 md:px-10 py-16 md:py-24 border-t border-outline-variant/40"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-outline-variant/40">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="font-label text-label-sm uppercase text-primary">
                HÀNH TRÌNH ĐÃ QUA · 2024–2026
              </span>
              <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
                Những hành trình đã qua. Những kỷ niệm còn mãi.
              </h2>
            </div>
            <Link
              href="/hanh-trinh"
              className="inline-flex items-center gap-1.5 font-label text-label-lg uppercase text-primary hover:underline shrink-0"
            >
              <span>KHÁM PHÁ LỊCH SỬ HOẠT ĐỘNG →</span>
            </Link>
          </div>

          <PastJourneys />
        </div>
      </section>

      {/* 5. FINAL CTA BANNER */}
      <FinalCtaBanner />
    </>
  );
}
