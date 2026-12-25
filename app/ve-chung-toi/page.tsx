import type { Metadata } from "next";
import { SmoothImage } from "@/components/SmoothImage";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Về chúng tôi",
  description:
    "Câu chuyện, triết lý, giá trị cốt lõi và nhịp sinh hoạt cuối tuần của CLB Đạp xe Thanh Bình.",
};

const STATS = [
  {
    value: "2024",
    title: "Năm khởi đầu hành trình",
    desc: "Bắt đầu từ nhóm nhỏ 8 thành viên yêu cung đường ngoại ô",
  },
  {
    value: "120+",
    title: "Thành viên đồng hành",
    desc: "Đa dạng độ tuổi, cùng chung nhịp đạp bền bỉ mỗi cuối tuần",
  },
  {
    value: "45+",
    title: "Cung đường Đông Nam Bộ",
    desc: "Từ Tây Ninh, Hồ Trị An đến dải đường ven biển Bà Rịa",
  },
];

const CORE_VALUES = [
  {
    code: "01 · SỨC KHỎE BỀN BỈ",
    title: "Nhịp đạp vừa sức, đều đặn",
    desc: "Mỗi chuyến đi được thiết kế với tốc độ trung bình 22–26 km/h, có nhóm dẫn đoàn và khóa đuôi để không ai bị bỏ lại phía sau.",
  },
  {
    code: "02 · KHÁM PHÁ BẢN ĐỊA",
    title: "Chạm vào vẻ đẹp miền Nam Bộ",
    desc: "Từ đường ven hồ Dầu Tiếng, rừng Mã Đà đến dải biển Long Hải – Bình Châu, mỗi hành trình đều có điểm dừng ẩm thực địa phương.",
  },
  {
    code: "03 · AN TOÀN & TỬ TẾ",
    title: "Văn hóa đi xe văn minh",
    desc: "Tuân thủ tín hiệu tay, giữ khoảng cách an toàn, trang bị đầy đủ đèn và mũ bảo hiểm là nguyên tắc chung trước mỗi giờ xuất phát.",
  },
];

const SUNDAY_RHYTHM = [
  {
    time: "05:15",
    title: "Tập trung & kiểm tra xe",
    desc: "Kiểm tra áp suất lốp, phanh, đèn và phổ biến lộ trình.",
  },
  {
    time: "05:30",
    title: "Xuất phát đón gió sớm",
    desc: "Di chuyển thành hàng đôi gọn gàng qua những tuyến đường xanh.",
  },
  {
    time: "08:00",
    title: "Trạm dừng cà phê & điểm tâm",
    desc: "Nghỉ ngơi, bổ sung nước và giao lưu cùng các thành viên mới.",
  },
  {
    time: "10:30",
    title: "Về điểm hẹn an toàn",
    desc: "Tổng kết hành trình và chia sẻ hình ảnh kỷ niệm lên nhóm CLB.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section id="gioi-thieu" className="w-full px-6 md:px-10 pt-14 md:pt-20 pb-16 md:pb-24">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-primary">
                VỀ CHÚNG TÔI · CLB ĐẠP XE THANH BÌNH
              </span>
              <h1 className="font-editorial text-editorial-lg-mobile md:text-editorial-lg text-on-surface text-balance">
                Không chỉ là đạp xe.
                <br className="hidden sm:inline" /> Đó là nhịp sống xanh cùng nhau.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Ra đời từ niềm yêu thích vận động nhẹ nhàng và thiên nhiên miền Đông Nam Bộ, CLB Đạp xe Thanh Bình là nơi những người bạn cùng chia sẻ từng buổi sáng trong lành trên yên xe.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-sm h-64 sm:h-96 lg:h-[480px] bg-surface-container-low">
            <SmoothImage
              src="/images/about_hero_village_banner_3x.webp"
              alt="Đoàn xe đạp CLB Thanh Bình đạp xe qua con đường làng rợp bóng cây xanh và đồng lúa Nam Bộ"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pt-4 border-t border-outline-variant/40">
            {STATS.map((s) => (
              <div key={s.value} className="flex flex-col gap-1.5">
                <span className="font-editorial text-editorial-md-mobile md:text-editorial-md text-primary tabular-nums">
                  {s.value}
                </span>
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

      {/* 2. CLUB PHILOSOPHY */}
      <section className="w-full px-6 md:px-10 py-16 md:py-24 bg-surface-container-low border-t border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-label text-label-sm uppercase text-primary">
              TRIẾT LÝ CỦA CLB
            </span>
            <blockquote className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
              “Mỗi vòng quay là một khoảng lặng giữa thiên nhiên, và mỗi người bạn đồng hành là một phần của hành trình.”
            </blockquote>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Chúng tôi không chạy theo thành tích tốc độ hay áp lực thi đấu. Ở Thanh Bình, điều quan trọng nhất là cảm giác hít thở không khí sớm mai, lắng nghe tiếng gió qua hàng cây cao su và cùng nhau về đích an toàn.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Dù bạn đi xe đạp đường trường, touring hay xe đạp địa hình, chỉ cần một chiếc mũ bảo hiểm và tinh thần cởi mở, luôn có một vị trí trong đội hình dành cho bạn.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure className="flex flex-col gap-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-surface-container">
                <SmoothImage
                  src="/images/shared_story_coffee_community_3x.webp"
                  alt="Các thành viên CLB Thanh Bình trò chuyện bên ly cà phê sáng sau chặng đạp"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                  className="object-cover"
                />
              </div>
              <figcaption className="font-body text-body-sm text-on-surface-variant">
                Trạm dừng cà phê sáng — nơi những câu chuyện ngoài công việc bắt đầu.
              </figcaption>
            </figure>

            <figure className="flex flex-col gap-3 sm:mt-10">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-surface-container">
                <SmoothImage
                  src="/images/shared_story_forest_route_3x.webp"
                  alt="Cung đường đồi núi xanh mướt trong sương sớm"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                  className="object-cover"
                />
              </div>
              <figcaption className="font-body text-body-sm text-on-surface-variant">
                Ưu tiên cung đường ít xe lớn, nhiều bóng cây và cảnh quan thiên nhiên.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="w-full px-6 md:px-10 py-16 md:py-24 border-t border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl pb-8 border-b border-outline-variant/40">
            <span className="font-label text-label-sm uppercase text-primary">
              GIÁ TRỊ CỐT LÕI
            </span>
            <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
              Ba điều giữ chúng tôi gắn bó trên mọi cung đường.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {CORE_VALUES.map((val) => (
              <article
                key={val.code}
                className="flex flex-col gap-3 pt-5 border-t border-primary/40"
              >
                <span className="font-label text-label-sm uppercase text-primary">
                  {val.code}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {val.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {val.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SUNDAY RHYTHM (Full-bleed 50/50 Split matching about.html) */}
      <section className="w-full p-0 border-t border-outline-variant/40 bg-surface-container-low">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative h-72 sm:h-96 lg:h-auto lg:min-h-[560px] overflow-hidden bg-surface">
            <SmoothImage
              src="/images/about_weekend_group_ride_3x.webp"
              alt="Hai thành viên CLB Đạp xe Thanh Bình thư thả đạp xe trên cung đường rợp bóng cây trong sương sớm"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 px-6 md:px-10 lg:px-16 py-14 md:py-20 flex flex-col justify-center">
            <div className="w-full max-w-[560px] flex flex-col gap-6">
              <span className="font-label text-label-sm uppercase text-primary">
                NHỊP SINH HOẠT CUỐI TUẦN
              </span>
              <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
                Một buổi sáng Chủ Nhật điển hình cùng Thanh Bình.
              </h2>

              <div className="flex flex-col divide-y divide-outline-variant/40 border-y border-outline-variant/40">
                {SUNDAY_RHYTHM.map((step) => (
                  <div key={step.time} className="py-4 flex items-center gap-6">
                    <span className="font-label text-label-sm text-primary w-16 shrink-0 tabular-nums">
                      {step.time}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-title text-title-md text-on-surface">
                        {step.title}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {step.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <FinalCtaBanner secondaryHref="/lich-trinh" secondaryLabel="XEM LỊCH TRÌNH" />
    </>
  );
}
