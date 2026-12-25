import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmoothImage } from "@/components/SmoothImage";

interface FinalCtaBannerProps {
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function FinalCtaBanner({
  secondaryHref,
  secondaryLabel,
}: FinalCtaBannerProps) {
  return (
    <section
      id="lien-he"
      className="relative w-full px-6 md:px-10 py-20 md:py-28 border-t border-outline-variant/40 overflow-hidden bg-surface-container-low"
    >
      <div className="absolute inset-0">
        <SmoothImage
          src="/images/shared_final_cta_sunset_ride_3x.webp"
          alt="Đoàn xe đạp CLB Thanh Bình dưới ánh hoàng hôn"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-surface/65" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-6">
        <span className="font-label text-label-sm uppercase text-primary">
          THAM GIA CÙNG CHÚNG TÔI
        </span>
        <h2 className="font-editorial text-editorial-lg-mobile md:text-editorial-lg text-on-surface max-w-4xl text-balance">
          Chuyến đi tiếp theo
          <br className="hidden sm:inline" /> có thể bắt đầu cùng bạn.
        </h2>
        <p className="font-body text-body-lg text-on-surface text-pretty max-w-2xl">
          Đừng chỉ đứng nhìn những cung đường đẹp. Hãy lên xe và cùng chúng tôi khám phá.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/lien-he"
            className="group btn-shine inline-flex items-center justify-center gap-2 px-7 py-4 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>LIÊN HỆ THAM GIA CLB</span>
            <ArrowRight
              className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          {secondaryHref && secondaryLabel && (
            <Link
              href={secondaryHref}
              className="group btn-outline-anim inline-flex items-center justify-center gap-2 px-7 py-4 rounded-sm border border-primary bg-surface/85 text-primary font-label text-label-lg uppercase hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{secondaryLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
