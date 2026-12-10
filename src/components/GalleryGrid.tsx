import React, { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../data/gallery';

/**
 * Photo grid with a click-to-open lightbox.
 * Keyboard: Escape closes, arrow keys move between photos.
 */
export const GalleryGrid: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + galleryImages.length - 1) % galleryImages.length)),
    []
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % galleryImages.length)),
    []
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') prev();
      if (event.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, close, prev, next]);

  const active = openIndex === null ? null : galleryImages[openIndex];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {galleryImages.map((image, index) => (
          <figure
            key={image.id}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition border border-gray-100"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              className="block w-full aspect-[4/3] overflow-hidden bg-gray-100 cursor-zoom-in"
              aria-label={`Open larger photo: ${image.caption}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </button>
            <figcaption className="px-4 py-3 flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#142B49]">{image.caption}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#D92332] bg-red-50 px-2 py-0.5 rounded-full">
                {image.category}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-2"
            aria-label="Close photo"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              prev();
            }}
            className="absolute left-2 sm:left-6 text-white bg-white/10 hover:bg-white/20 rounded-full p-2"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            className="absolute right-2 sm:right-6 text-white bg-white/10 hover:bg-white/20 rounded-full p-2"
            aria-label="Next photo"
          >
            <ChevronRight className="w-7 h-7" />
          </button>

          <figure className="max-w-4xl w-full" onClick={(event) => event.stopPropagation()}>
            <img
              src={active.src}
              alt={active.alt}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            <figcaption className="text-center text-white/90 text-sm mt-3">
              {active.caption} — {openIndex! + 1} / {galleryImages.length}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
};
