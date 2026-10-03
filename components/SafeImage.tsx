"use client";

import React, { useState, useEffect } from "react";
import Image, { ImageProps } from "next/image";
import { Sparkles, Telescope } from "lucide-react";

const DEFAULT_FALLBACK_IMAGE = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
  fallbackIcon?: React.ReactNode;
}

export default function SafeImage({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK_IMAGE,
  className = "",
  fill,
  width,
  height,
  priority,
  sizes,
  ...props
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState<string | any>(src);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      if (fallbackSrc && imgSrc !== fallbackSrc) {
        setImgSrc(fallbackSrc);
      }
    }
  };

  return (
    <div className={`relative overflow-hidden bg-slate-900/10 ${fill ? "w-full h-full" : ""}`}>
      {/* Loading Skeleton */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
          <Telescope className="w-5 h-5 text-slate-400 opacity-40 animate-spin" />
        </div>
      )}

      {/* Primary Image */}
      <Image
        src={imgSrc || fallbackSrc}
        alt={alt || "Astrophysics Observation"}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        priority={priority}
        sizes={sizes || (fill ? "100vw" : undefined)}
        unoptimized
        onError={handleError}
        onLoad={() => setIsLoaded(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        {...props}
      />

      {/* Deep Fallback in case both primary & fallback fail */}
      {hasError && !isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-rose-950 flex flex-col items-center justify-center p-4 text-center">
          <Sparkles className="w-6 h-6 text-rose-400 mb-1 animate-pulse" />
          <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider font-semibold">
            Deep Space Observatory Telemetry
          </span>
        </div>
      )}
    </div>
  );
}
