import type { Metadata } from "next";
import { SmoothImage } from "@/components/SmoothImage";
import { ContactExperience } from "@/components/ContactExperience";

export const metadata: Metadata = {
  title: "Liên hệ & Biểu phí",
  description:
    "Xem biểu phí tham gia thành viên CLB Đạp xe Thanh Bình, thông tin liên hệ và đăng ký đồng hành cùng đoàn mỗi cuối tuần.",
};

export default function ContactPage() {
  return (
    <>
      {/* 1. HERO HEADER */}
      <section className="w-full px-6 md:px-10 pt-14 md:pt-20 pb-16 md:pb-20">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-primary">
                LIÊN HỆ &amp; THAM GIA THÀNH VIÊN
              </span>
              <h1 className="font-editorial text-editorial-lg-mobile md:text-editorial-lg text-on-surface text-balance">
                Đồng hành cùng Thanh Bình từ những vòng đạp đầu tiên.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Dù bạn muốn đạp thử một buổi sáng cuối tuần hay trở thành thành viên gắn bó dài lâu, mọi biểu phí sinh hoạt và kênh kết nối đều được trình bày rõ ràng ngay bên dưới.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-sm h-64 sm:h-96 lg:h-[440px] bg-surface-container-low">
            <SmoothImage
              src="/assets/aistudio/contact_club_meetup_dawn_3x_33ee332d.webp"
              alt="Ba thành viên CLB Đạp xe Thanh Bình trò chuyện bên cung đường ven hồ trong sương sớm"
              fill
              priority
              quality={90}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 2. PRICING & REGISTRATION FORM */}
      <ContactExperience />
    </>
  );
}
