import { useState, type CSSProperties, type ImgHTMLAttributes } from "react";

type Loading = ImgHTMLAttributes<HTMLImageElement>["loading"];
type FetchPriority = "high" | "low" | "auto";
type ImageMode = "modern" | "webp" | "fallback" | "unavailable";

export type ResponsiveImageProps = {
  avifSrc: string;
  webpSrc: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  fallbackSrc?: string;
  mobileAvifSrc?: string;
  mobileWebpSrc?: string;
  mobileBreakpoint?: number;
  alt: string;
  width: number;
  height: number;
  className?: string;
  loading?: Loading;
  fetchPriority?: FetchPriority;
  sizes?: string;
  objectPosition?: string;
  mobileObjectPosition?: string;
};

export function ResponsiveImage({
  avifSrc,
  webpSrc,
  avifSrcSet,
  webpSrcSet,
  fallbackSrc,
  mobileAvifSrc,
  mobileWebpSrc,
  mobileBreakpoint = 767,
  alt,
  width,
  height,
  className = "",
  loading = "lazy",
  fetchPriority = "auto",
  sizes = "100vw",
  objectPosition = "center center",
  mobileObjectPosition,
}: ResponsiveImageProps) {
  const [mode, setMode] = useState<ImageMode>("modern");
  const [loaded, setLoaded] = useState(false);
  const media = `(max-width: ${mobileBreakpoint}px)`;
  const style = {
    "--image-object-position": objectPosition,
    "--image-object-position-mobile":
      mobileObjectPosition ?? objectPosition,
  } as CSSProperties;

  const handleError = () => {
    setLoaded(false);
    setMode((current) => {
      if (current === "modern") return "webp";
      if (current === "webp" && fallbackSrc) return "fallback";
      return "unavailable";
    });
  };

  if (mode === "unavailable") {
    return (
      <span
        className={`responsive-image responsive-image--unavailable ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <picture
      className={`responsive-image${loaded ? " responsive-image--loaded" : ""} ${className}`}
      style={style}
      data-image-mode={mode}
    >
      {mode === "modern" && mobileAvifSrc && (
        <source media={media} srcSet={mobileAvifSrc} type="image/avif" />
      )}
      {mode === "modern" && (
        <source srcSet={avifSrcSet ?? avifSrc} type="image/avif" />
      )}
      {(mode === "modern" || mode === "webp") && mobileWebpSrc && (
        <source media={media} srcSet={mobileWebpSrc} type="image/webp" />
      )}
      {(mode === "modern" || mode === "webp") && (
        <source srcSet={webpSrcSet ?? webpSrc} type="image/webp" />
      )}
      <img
        src={fallbackSrc ?? webpSrc}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        onError={handleError}
      />
    </picture>
  );
}
