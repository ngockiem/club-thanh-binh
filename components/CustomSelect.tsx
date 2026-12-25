"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomSelectProps {
  label: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function CustomSelect({
  label,
  name,
  options,
  value,
  onChange,
  className,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const labelId = `${id}-label`;
  const listboxId = `${id}-listbox`;

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("relative flex flex-col gap-1.5", className)}>
      <label
        id={labelId}
        htmlFor={`${id}-trigger`}
        className="font-label text-label-sm uppercase text-on-surface-variant"
      >
        {label}
      </label>
      <input type="hidden" name={name} value={value} />
      <button
        id={`${id}-trigger`}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${labelId} ${id}-value`}
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border text-left font-body text-body-md text-on-surface flex items-center justify-between gap-3 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
          open ? "border-primary ring-2 ring-primary/20" : "border-outline-variant/80 hover:border-primary/60"
        )}
      >
        <span id={`${id}-value`} className="truncate">
          {value}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-on-surface-variant shrink-0 transition-transform duration-200",
            open && "rotate-180 text-primary"
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 bg-surface-container-lowest border border-outline-variant/70 rounded-sm shadow-lg py-1 max-h-60 overflow-y-auto"
          >
            {options.map((opt) => {
              const selected = opt === value;
              return (
                <li key={opt} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={cn(
                      "w-full px-3.5 py-2.5 text-left font-body text-body-md flex items-center justify-between gap-3 transition-colors",
                      selected
                        ? "bg-surface-container-low text-primary font-medium"
                        : "text-on-surface hover:bg-surface-container-low/70"
                    )}
                  >
                    <span>{opt}</span>
                    <Check
                      className={cn(
                        "w-4 h-4 text-primary shrink-0 transition-opacity",
                        selected ? "opacity-100" : "opacity-0"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
