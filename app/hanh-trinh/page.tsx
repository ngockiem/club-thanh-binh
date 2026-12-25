import type { Metadata } from "next";
import { SmoothImage } from "@/components/SmoothImage";
import { ToursCatalog } from "@/components/ToursCatalog";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Hành trình",
  description:
    "Khám phá 7 cung đường đạp xe tiêu biểu của CLB Đạp xe Thanh Bình quanh TP.HCM, Tây Ninh, Đồng Nai, Bà Rịa – Vũng Tàu, Bảo Lộc và Bến Tre.",
};

const STATS = [
  {
    value: "Chủ Nhật",
    title: "Lịch khởi hành định kỳ",
    desc: "Tập trung lúc 05:00 – 05:30 để đón không khí mát lành sớm mai",
  },
  {
    value: "22–26",
    unit: "km/h",
    title: "Tốc độ trung bình ổn định",
    desc: "Phù hợp nhiều dòng xe, có dẫn đoàn và khóa đuôi giữ nhịp",
  },
  {
    value: "15–25",
    title: "Thành viên mỗi chuyến",
    desc: "Quy mô gọn nhẹ để giữ khoảng cách an toàn và dễ kết nối",
  },
];

const PREP_TIPS = [
  {
    code: "01 · TRANG BỊ AN TOÀN",
    title: "Mũ bảo hiểm & đèn tín hiệu",
    desc: "Mọi thành viên tham gia cần đội mũ bảo hiểm đạt chuẩn, gắn đèn trước – đèn hậu khi xuất phát sớm và mang theo hai bình nước cá nhân.",
  },
  {
    code: "02 · NHỊP ĐỘ & ĐỘI HÌNH",
    title: "Giữ hàng lối và tín hiệu tay",
    desc: "Đoàn di chuyển theo hàng một hoặc hàng đôi sát lề phải, truyền tín hiệu khi có chướng ngại vật và luôn giữ khoảng cách an toàn.",
  },
  {
    code: "03 · HỖ TRỢ DỌC ĐƯỜNG",
    title: "Luôn có nhóm dẫn và khóa đuôi",
    desc: "Mỗi tour đều có người dẫn tốc độ, bộ đồ nghề vá lốp cơ bản và thành viên khóa đuôi đi sau cùng để không ai phải đạp một mình.",
  },
];

export default function ToursPage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section id="tour-sap-toi" className="w-full px-6 md:px-10 pt-14 md:pt-20 pb-16 md:pb-24">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-primary">
                HÀNH TRÌNH ĐẠP XE · CLB THANH BÌNH
              </span>
              <h1 className="font-editorial text-editorial-lg-mobile md:text-editorial-lg text-on-surface text-balance">
                Mỗi cuối tuần một cung đường.
                <br className="hidden sm:inline" /> Nhẹ nhàng giữa thiên nhiên.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Tổng hợp các hành trình đã qua và sắp khởi hành của CLB Đạp xe Thanh Bình — nơi mỗi cung đường đều ưu tiên sự an toàn, cảnh quan xanh mát và những điểm dừng cà phê địa phương.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-sm h-64 sm:h-96 lg:h-[480px] bg-surface-container-low">
            <SmoothImage
              src="/images/tour_hero_coastal_pass_aerial_3x.webp"
              alt="Góc chụp từ trên cao đoàn xe đạp CLB Thanh Bình đi qua cung đường đèo Nước Ngọt"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pt-4 border-t border-outline-variant/40">
            {STATS.map((s) => (
              <div key={s.value} className="flex flex-col gap-1.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-editorial text-editorial-md-mobile md:text-editorial-md text-primary tabular-nums">
                    {s.value}
                  </span>
                  {s.unit && (
                    <span className="font-body text-body-md text-primary/80">
                      {s.unit}
                    </span>
                  )}
                </div>
                <span className="font-headline text-title-md text-on-surface">
                  {s.title}
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FILTERABLE TOURS CATALOG */}
      <section className="w-full px-6 md:px-10 py-16 md:py-24 bg-surface-container-low border-t border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto">
          <ToursCatalog />
        </div>
      </section>

      {/* 3. PREPARATION TIPS */}
      <section className="w-full px-6 md:px-10 py-16 md:py-24 border-t border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl pb-8 border-b border-outline-variant/40">
            <span className="font-label text-label-sm uppercase text-primary">
              CHUẨN BỊ TRƯỚC CHUYẾN ĐI
            </span>
            <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
              Ba lưu ý nhỏ để cả đoàn có một buổi sáng an toàn và trọn vẹn.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {PREP_TIPS.map((tip) => (
              <article
                key={tip.code}
                className="flex flex-col gap-3 pt-5 border-t border-primary/40"
              >
                <span className="font-label text-label-sm uppercase text-primary">
                  {tip.code}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {tip.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {tip.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FINAL CTA */}
      <FinalCtaBanner secondaryHref="/lich-trinh" secondaryLabel="XEM LỊCH TRÌNH" />
    </>
  );
}
