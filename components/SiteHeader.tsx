"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { CLUB_INFO } from "@/lib/data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Trang chủ" },
  { href: "/ve-chung-toi", label: "Về chúng tôi" },
  { href: "/lich-trinh", label: "Lịch trình" },
  { href: "/hanh-trinh", label: "Hành trình" },
  { href: "/lien-he", label: "Liên hệ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-surface/95 backdrop-blur-sm border-b border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group min-w-0">
            <span className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg overflow-hidden bg-primary shrink-0 transition-transform duration-150 group-hover:scale-105">
              <Image
                src={CLUB_INFO.logo}
                alt="Logo CLB Đạp xe Thanh Bình"
                fill
                sizes="36px"
                priority
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </span>
            <span className="font-headline text-[14px] sm:text-title-md text-on-surface tracking-tight whitespace-nowrap">
              {CLUB_INFO.name}
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "font-body text-body-sm transition-colors hover:text-primary whitespace-nowrap",
                    active ? "text-primary font-medium" : "text-on-surface-variant"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary Header CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/lien-he"
              className="btn-shine hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              THAM GIA CÙNG CHÚNG TÔI
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant/70 bg-surface-container-lowest/80 text-on-surface hover:bg-surface-container-low transition-colors shrink-0"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu điều hướng di động"
            className="fixed inset-0 z-50 lg:hidden"
          >
            <motion.button
              type="button"
              aria-label="Đóng menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-on-primary-container/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[min(86vw,340px)] bg-surface border-l border-outline-variant/40 shadow-2xl flex flex-col"
            >
              <div className="h-16 px-4 border-b border-outline-variant/40 flex items-center justify-between gap-3 shrink-0">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 min-w-0"
                >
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
                  <span className="font-headline text-[14px] text-on-surface tracking-tight whitespace-nowrap">
                    {CLUB_INFO.name}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Đóng menu điều hướng"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant/70 text-on-surface hover:bg-surface-container-low shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Menu di động" className="flex flex-col p-5 gap-1 flex-1 overflow-y-auto">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.24 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block px-3 py-3 rounded-sm font-body text-body-lg border-b border-outline-variant/25 transition-colors",
                          active
                            ? "text-primary font-semibold bg-primary-container/35"
                            : "text-on-surface hover:text-primary hover:bg-surface-container-low"
                        )}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}
                <div className="pt-5">
                  <Link
                    href="/lien-he"
                    onClick={() => setMenuOpen(false)}
                    className="btn-shine w-full inline-flex items-center justify-center px-5 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container"
                  >
                    THAM GIA CÙNG CHÚNG TÔI
                  </Link>
                </div>
                <div className="mt-auto pt-6 border-t border-outline-variant/40 text-body-sm text-on-surface-variant flex flex-col gap-1.5">
                  <p className="font-label text-label-sm uppercase text-primary">
                    Điểm hẹn Chủ Nhật
                  </p>
                  <p>{CLUB_INFO.meetupPoint}</p>
                  <p className="tabular-nums">Zalo / ĐT: {CLUB_INFO.phoneDisplay}</p>
                </div>
              </nav>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
