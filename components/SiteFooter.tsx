import Link from "next/link";
import Image from "next/image";
import { CLUB_INFO } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer
      id="footer-contact"
      className="w-full px-6 md:px-10 pt-12 pb-8 bg-surface border-t border-outline-variant/40"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-outline-variant/40">
          {/* Col 1: Club Identity */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="relative w-8 h-8 rounded-lg overflow-hidden bg-primary shrink-0">
                <Image
                  src={CLUB_INFO.logo}
                  alt="Logo CLB Đạp xe Thanh Bình"
                  fill
                  sizes="32px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </span>
              <span className="font-headline text-title-md text-on-surface">
                {CLUB_INFO.name}
              </span>
            </Link>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Cộng đồng yêu thích đạp xe, rèn luyện sức khỏe, khám phá thiên nhiên và sẻ chia những hành trình đáng nhớ.
            </p>
          </div>

          {/* Col 2: Điều hướng */}
          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-primary">ĐIỀU HƯỚNG</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/ve-chung-toi" className="hover:text-primary transition-colors">
                  Về chúng tôi
                </Link>
              </li>
              <li>
                <Link href="/lich-trinh" className="hover:text-primary transition-colors">
                  Lịch trình
                </Link>
              </li>
              <li>
                <Link href="/hanh-trinh" className="hover:text-primary transition-colors">
                  Hành trình
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Hoạt động */}
          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-primary">HOẠT ĐỘNG</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
              <li>
                <Link href="/lich-trinh" className="hover:text-primary transition-colors">
                  Lịch đạp cuối tuần
                </Link>
              </li>
              <li>
                <Link href="/ve-chung-toi" className="hover:text-primary transition-colors">
                  Triết lý CLB
                </Link>
              </li>
              <li>
                <Link href="/lien-he#bao-gia" className="hover:text-primary transition-colors">
                  Biểu phí thành viên
                </Link>
              </li>
              <li>
                <Link href="/lien-he#dang-ky" className="hover:text-primary transition-colors">
                  Đăng ký tham gia
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Liên hệ & Kết nối */}
          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-primary">LIÊN HỆ</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
              <li>
                Zalo / ĐT:{" "}
                <a
                  href={CLUB_INFO.phoneHref}
                  className="hover:text-primary transition-colors tabular-nums"
                >
                  {CLUB_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                Email:{" "}
                <a href={CLUB_INFO.emailHref} className="hover:text-primary transition-colors">
                  {CLUB_INFO.email}
                </a>
              </li>
              <li>Điểm hẹn: {CLUB_INFO.meetupPoint}</li>
              <li className="pt-1 flex items-center gap-4">
                <Link href="/lien-he" className="text-primary hover:underline">
                  Facebook
                </Link>
                <Link href="/lien-he" className="text-primary hover:underline">
                  Nhóm Zalo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          id="footer-copyright"
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-on-surface-variant"
        >
          <span>{CLUB_INFO.copyright}</span>
          <span>{CLUB_INFO.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
