"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type GalleryPhoto = [file: string, alt: string];

type PhotoLightboxGalleryProps = {
  photos: GalleryPhoto[];
  imageBase: string;
  variant?: "default" | "portrait";
};

export default function PhotoLightboxGallery({ photos, imageBase, variant = "default" }: PhotoLightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const showPrevious = () => setActiveIndex((index) => index === null ? null : (index - 1 + photos.length) % photos.length);
  const showNext = () => setActiveIndex((index) => index === null ? null : (index + 1) % photos.length);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  return (
    <>
      <div className="mb-4 flex justify-end">
        <button type="button" onClick={() => setActiveIndex(0)} className="rounded-full px-5 py-2 text-sm font-semibold transition-opacity hover:opacity-90" style={{ background: "var(--accent)", color: "#ffffff" }}>
          Start slideshow →
        </button>
      </div>
      <div className={`grid ${variant === "portrait" ? "grid-cols-3" : "grid-cols-2 md:grid-cols-3"} gap-3`}>
        {photos.map(([file, alt], index) => (
          <figure key={file}>
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="block w-full text-left cursor-zoom-in rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label={`Open photo: ${alt}`}
            >
              <Image src={`${imageBase}${file}`} alt={alt} width={1000} height={variant === "portrait" ? 1778 : 700} className={`w-full ${variant === "portrait" ? "aspect-[9/16] h-auto" : "h-44"} object-cover rounded-lg`} />
            </button>
            <figcaption className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{alt}</figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Photo slideshow"
          style={{ background: "rgba(0, 0, 0, 0.9)" }}
          onClick={close}
        >
          <div className="relative w-full h-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <Image
              src={`${imageBase}${photos[activeIndex][0]}`}
              alt={photos[activeIndex][1]}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
            <button type="button" onClick={close} className="absolute right-0 top-0 rounded-full px-4 py-2 text-2xl leading-none text-white bg-black/60 hover:bg-black/80" aria-label="Close slideshow">×</button>
            <button type="button" onClick={showPrevious} className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full px-4 py-3 text-2xl text-white bg-black/60 hover:bg-black/80" aria-label="Previous photo">‹</button>
            <button type="button" onClick={showNext} className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full px-4 py-3 text-2xl text-white bg-black/60 hover:bg-black/80" aria-label="Next photo">›</button>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full px-4 py-2 text-sm text-white bg-black/60 whitespace-nowrap">{activeIndex + 1} / {photos.length} · {photos[activeIndex][1]}</div>
          </div>
        </div>
      )}
    </>
  );
}
