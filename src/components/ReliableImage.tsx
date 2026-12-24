import React, { useEffect, useRef, useState } from "react";

export interface ReliableImageSource {
  srcSet: string;
  type?: string;
  media?: string;
  width?: number;
  height?: number;
}

export interface ReliableImageProps {
  src: string;
  webpSrc?: string;
  sources?: ReliableImageSource[];
  alt: string;
  width: number;
  height: number;
  className?: string;
  pictureClassName?: string;
  priority?: boolean;
  maxRetries?: number;
  fallbackContent?: React.ReactNode;
  fallbackClassName?: string;
}

function appendRetryParam(url: string, attempt: number): string {
  if (attempt <= 0 || url.startsWith("data:") || url.startsWith("blob:")) {
    return url;
  }
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}img_retry=${attempt}`;
}

export function ReliableImage({
  src,
  webpSrc,
  sources,
  alt,
  width,
  height,
  className,
  pictureClassName,
  priority = false,
  maxRetries = 2,
  fallbackContent,
  fallbackClassName,
}: ReliableImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<number | null>(null);
  const retryCountRef = useRef(0);
  const [retryCount, setRetryCount] = useState(0);
  const [useFallbackFormatOnly, setUseFallbackFormatOnly] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  // Reset state whenever primary src changes
  useEffect(() => {
    retryCountRef.current = 0;
    setRetryCount(0);
    setUseFallbackFormatOnly(false);
    setHasFailed(false);
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
    };
  }, [src, webpSrc]);

  const scheduleRetryOrFail = () => {
    if (retryTimerRef.current !== null) {
      return;
    }

    const next = retryCountRef.current + 1;
    if (next > maxRetries) {
      setHasFailed(true);
      return;
    }

    const delayMs = next === 1 ? 350 : 1000;
    retryTimerRef.current = window.setTimeout(() => {
      retryTimerRef.current = null;
      retryCountRef.current = next;
      // On retry, bypass WebP sources in case the browser/WebView had a WebP decode error
      setUseFallbackFormatOnly(true);
      setRetryCount(next);
    }, delayMs);
  };

  // Guard against React hydration/mount race where an image already errored before onError attached
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.currentSrc !== "" && img.naturalWidth === 0 && !hasFailed) {
      scheduleRetryOrFail();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, retryCount, hasFailed]);

  if (hasFailed) {
    if (fallbackContent) {
      return <>{fallbackContent}</>;
    }
    return (
      <div
        role="img"
        aria-label={alt}
        className={
          fallbackClassName ||
          "flex items-center justify-center bg-slate-100 text-slate-400 text-xs font-medium select-none"
        }
      >
        <span className="px-2 text-center">{alt}</span>
      </div>
    );
  }

  const resolvedSrc = appendRetryParam(src, retryCount);
  const activeSources: ReliableImageSource[] = useFallbackFormatOnly
    ? (sources ?? []).filter((s) => s.type !== "image/webp").map((s) => ({
        ...s,
        srcSet: appendRetryParam(s.srcSet, retryCount),
      }))
    : [
        ...(sources ?? []).map((s) => ({
          ...s,
          srcSet: appendRetryParam(s.srcSet, retryCount),
        })),
        ...(webpSrc
          ? [{ srcSet: appendRetryParam(webpSrc, retryCount), type: "image/webp", width, height }]
          : []),
      ];

  const handleLoad = () => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    if (hasFailed) {
      setHasFailed(false);
    }
  };

  return (
    <picture className={pictureClassName}>
      {activeSources.map((source, idx) => (
        <source
          key={`${source.media ?? "all"}-${source.type ?? "default"}-${idx}`}
          media={source.media}
          srcSet={source.srcSet}
          type={source.type}
          width={source.width}
          height={source.height}
        />
      ))}
      <img
        ref={imgRef}
        src={resolvedSrc}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        onLoad={handleLoad}
        onError={scheduleRetryOrFail}
        className={className}
      />
    </picture>
  );
}
