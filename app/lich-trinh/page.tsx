import type { Metadata } from "next";
import { ScheduleBoard } from "@/components/ScheduleBoard";

export const metadata: Metadata = {
  title: "Lịch trình",
  description:
    "Theo dõi lịch đạp xe cuối tuần sắp tới của CLB Đạp xe Thanh Bình, kiểm tra số chỗ trống và đăng ký giữ chỗ trực tuyến.",
};

const STATS = [
  {
    value: "Chủ Nhật",
    title: "Lịch khởi hành cố định",
    desc: "Cập nhật liên tục trước 2–4 tuần để hội viên sắp xếp thời gian.",
  },
  {
    value: "15–25",
    title: "Giới hạn sĩ số mỗi chuyến",
    desc: "Giữ đội hình gọn gàng, an toàn và vừa đủ chỗ trên xe trung chuyển.",
  },
  {
    value: "48 giờ",
    title: "Chốt danh sách trước giờ chạy",
    desc: "Gửi định vị GPS và danh sách xe chở xe đạp qua nhóm Zalo hội viên.",
  },
];

export default function SchedulePage() {
  return (
    <>
      {/* 1. HERO HEADER */}
      <section className="w-full px-6 md:px-10 pt-14 md:pt-20 pb-12 md:pb-16">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-primary">
                LỊCH HÀNH TRÌNH · HỘI VIÊN
              </span>
              <h1 className="font-editorial text-editorial-lg-mobile md:text-editorial-lg text-on-surface text-balance">
                Lịch đạp cuối tuần &amp; giữ chỗ cùng đoàn.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Hội viên theo dõi lịch khởi hành các tuần sắp tới, nhấn vào từng lịch trình để kiểm tra số chỗ còn trống, phương án trung chuyển và đăng ký giữ chỗ trực tiếp.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pt-6 border-t border-outline-variant/40">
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

      {/* 2. INTERACTIVE MASTER-DETAIL BOARD */}
      <section className="w-full px-6 md:px-10 py-14 md:py-20 bg-surface-container-low border-t border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto">
          <ScheduleBoard />
        </div>
      </section>
    </>
  );
}
