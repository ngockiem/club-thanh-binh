"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [show, setShow] = useState(false);
  const [mobileLift, setMobileLift] = useState(0);

  useEffect(() => {
    const update = () => {
      setShow(window.scrollY > 360);

      if (window.innerWidth >= 640) {
        setMobileLift((prev) => (prev === 0 ? prev : 0));
        return;
      }

      const copyrightEl = document.getElementById("footer-copyright");
      if (!copyrightEl) {
        setMobileLift((prev) => (prev === 0 ? prev : 0));
        return;
      }

      // copyrightEl includes pt-6 (24px); keep button bottom 12px above the copyright text (base bottom-4 = 16px)
      const rect = copyrightEl.getBoundingClientRect();
      const nextLift = Math.max(0, Math.round(window.innerHeight - rect.top - 28));
      setMobileLift((prev) => (prev === nextLift ? prev : nextLift));
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const handleClick = () => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          id="back-to-top"
          type="button"
          onClick={handleClick}
          aria-label="Lên đầu trang"
          initial={{ opacity: 0, y: 16 - mobileLift, scale: 0.9 }}
          animate={{ opacity: 1, y: -mobileLift, scale: 1 }}
          exit={{ opacity: 0, y: 16 - mobileLift, scale: 0.9 }}
          transition={{
            opacity: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
            y: { type: "spring", stiffness: 420, damping: 38, mass: 0.5 },
          }}
          className="group btn-shine fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-on-primary shadow-md border border-on-primary/15 flex items-center justify-center hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        >
          <ArrowUp
            className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
