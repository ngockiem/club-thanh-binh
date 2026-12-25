"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface SmoothImageProps extends Omit<ImageProps, "onLoad"> {
  wrapperClassName?: string;
}

export function SmoothImage({
  className,
  alt,
  priority,
  quality = 82,
  ...props
}: SmoothImageProps) {
  const [loaded, setLoaded] = useState(Boolean(priority));

  return (
    <Image
      alt={alt}
      priority={priority}
      quality={quality}
      loading={priority ? undefined : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      className={cn(
        "transition-opacity duration-500 ease-out",
        loaded ? "opacity-100" : "opacity-0",
        className
      )}
      {...props}
    />
  );
}
