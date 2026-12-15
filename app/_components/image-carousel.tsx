"use client";

import Image from "next/image";
import { cn } from "cn";
import ImageCarouselArrow from "@/app/_components/image-carousel-arrow";
import { useCarousel } from "@/app/_hooks/shared/use-carousel";
import { CAROUSEL_AUTOPLAY_MS } from "@/app/_lib/constants";

function ImageCarousel({
  images,
  alt,
  sizes,
  className,
  preload = false,
  showCount = false,
  autoplayMs = CAROUSEL_AUTOPLAY_MS,
}: ImageCarouselProps) {
  const { trackRef, index, goTo, handleScroll, pauseProps, next, previous } = useCarousel(images.length, autoplayMs);
  const hasMany = images.length > 1;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={alt}
      className={cn("group/carousel relative overflow-hidden", className)}
      {...pauseProps}
    >
      <div ref={trackRef} onScroll={handleScroll} className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain">
        {images.map((image, imageIndex) => (
          <div
            key={image}
            role="group"
            aria-roledescription="slide"
            aria-label={`${imageIndex + 1} of ${images.length}`}
            className="relative h-full w-full shrink-0 snap-center"
          >
            <Image
              fill
              src={image}
              alt={`${alt}, photo ${imageIndex + 1}`}
              sizes={sizes}
              preload={preload && imageIndex === 0}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {hasMany && (
        <>
          <ImageCarouselArrow direction="previous" onClick={previous} />
          <ImageCarouselArrow direction="next" onClick={next} />
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
            {images.map((image, imageIndex) => (
              <button
                key={image}
                type="button"
                aria-label={`Show photo ${imageIndex + 1}`}
                aria-current={imageIndex === index}
                onClick={() => goTo(imageIndex)}
                className={cn(
                  "h-0.5 w-7 transition-colors focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent-50",
                  imageIndex === index ? "bg-accent-50" : "bg-accent-50/40 hover:bg-accent-50/70"
                )}
              />
            ))}
          </div>
          {showCount && (
            <span className="absolute top-4 right-4 bg-primary-975/60 px-3 pt-1.5 pb-1 text-[10px] font-semibold tracking-[0.2em] text-accent-50 tabular-nums">
              {index + 1} / {images.length}
            </span>
          )}
        </>
      )}
    </div>
  );
}

export default ImageCarousel;
