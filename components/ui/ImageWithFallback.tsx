"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Flame } from "lucide-react";
import { cn } from "@/lib/cn";

type ImageWithFallbackProps = Omit<ImageProps, "src"> & {
  src?: ImageProps["src"];
  wrapperClassName?: string;
};

export function ImageWithFallback({
  className,
  wrapperClassName,
  alt,
  src,
  ...props
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-brown/25 via-cream-dim to-gold/20 text-brown/40",
          props.fill && "absolute inset-0 h-full w-full",
          wrapperClassName,
          className
        )}
        role="img"
        aria-label={typeof alt === "string" ? alt : "Image coming soon"}
      >
        <Flame className="h-10 w-10" strokeWidth={1.25} aria-hidden />
      </div>
    );
  }

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
