import type { Metadata } from "next";
import "./globals.css";
import { CLUB_INFO } from "@/lib/data";
import { DemoNotice } from "@/components/DemoNotice";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";

export const metadata: Metadata = {
  metadataBase: new URL(CLUB_INFO.siteUrl),
  title: {
    default: "CLB Đạp xe Thanh Bình — Đạp xe cùng nhau. Khám phá muôn nơi.",
    template: "%s — CLB Đạp xe Thanh Bình",
  },
  description:
    "Cộng đồng yêu thích đạp xe, rèn luyện sức khỏe, khám phá thiên nhiên và sẻ chia những hành trình đáng nhớ tại TP. Hồ Chí Minh và Đông Nam Bộ.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: CLUB_INFO.siteUrl,
    siteName: CLUB_INFO.shortName,
    title: "CLB Đạp xe Thanh Bình — Đạp xe cùng nhau. Khám phá muôn nơi.",
    description:
      "Cùng nhau rèn luyện sức khỏe, khám phá những cung đường mới và lưu giữ những khoảnh khắc đáng nhớ mỗi cuối tuần.",
    images: [
      {
        url: "/images/home_hero_aerial_forest_road_3x.webp",
        width: 1200,
        height: 675,
        alt: "Đoàn xe đạp CLB Thanh Bình trên cung đường rừng xanh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CLB Đạp xe Thanh Bình — Đạp xe cùng nhau. Khám phá muôn nơi.",
    description:
      "Cộng đồng yêu thích đạp xe, rèn luyện sức khỏe và khám phá thiên nhiên Đông Nam Bộ.",
    images: ["/images/home_hero_aerial_forest_road_3x.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&family=Commissioner:wght@400;500;600;700&family=Crimson+Pro:ital,wght@0,500;0,600;1,500;1,600&family=Spline+Sans+Mono:wght@500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased overflow-x-clip selection:bg-primary-container selection:text-on-primary-container">
        <DemoNotice />
        <SiteHeader />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
