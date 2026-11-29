import React, { useState } from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { RoyalDivider } from '../common/RoyalMotifs';
import { Image, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import kundanPhoto from '../../assets/couple/kundan.jpg';
import chandaPhoto from '../../assets/couple/chanda.jpg';

export const PhotoGallery: React.FC = () => {
  const { gallery } = weddingConfig;
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  if (!gallery || gallery.length === 0) return null;

  const getPhotoUrl = (url: string) => {
    if (url.includes('kundan.jpg')) return kundanPhoto;
    if (url.includes('chanda.jpg')) return chandaPhoto;
    return url;
  };

  const openLightbox = (index: number) => {
    setActivePhotoIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActivePhotoIndex(null);
    document.body.style.overflow = 'auto';
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((activePhotoIndex - 1 + gallery.length) % gallery.length);
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((activePhotoIndex + 1) % gallery.length);
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 px-4 bg-ivory-50 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <Image className="w-3.5 h-3.5 text-gold-deep" />
            <span>Memories &amp; Moments</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            Beautiful Moments
          </h2>

          <p className="font-hindi text-maroon-800 text-lg sm:text-xl font-medium mt-1">
            स्नेहमयी स्मृतियां
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            A glimpse into the joyous rituals, rich Indian traditions, and auspicious blessings that frame Kundan and Chanda's wedding celebrations.
          </p>
        </div>

        {/* Responsive Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {gallery.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(index)}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer border-2 border-gold/50 shadow-md hover:shadow-royal transition-all duration-300"
            >
              <img
                src={getPhotoUrl(photo.url)}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/80 via-maroon-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Monogram / Zoom icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-maroon-900/70 border border-gold/60 flex items-center justify-center text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Caption at bottom */}
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <h4 className="font-heading text-base sm:text-lg font-bold text-white drop-shadow-sm">
                  {photo.title}
                </h4>
                <p className="text-xs text-ivory/80 line-clamp-1 font-body mt-0.5">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhotoIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-300"
          role="dialog"
          aria-modal="true"
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-maroon-900/80 border border-gold/60 text-white hover:text-gold transition-colors"
            aria-label="Close photo viewer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Prev Button */}
          <button
            onClick={prevPhoto}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-maroon-900/80 border border-gold/60 text-white hover:text-gold transition-colors shadow-lg"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Active Image and Caption Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center text-center"
          >
            <img
              src={getPhotoUrl(gallery[activePhotoIndex].url)}
              alt={gallery[activePhotoIndex].title}
              className="max-w-full max-h-[70vh] rounded-xl object-contain border-2 border-gold shadow-2xl"
            />
            <div className="mt-3 text-center px-4">
              <h3 className="font-heading text-lg sm:text-2xl font-bold text-gold-shimmer">
                {gallery[activePhotoIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-ivory/80 max-w-lg mx-auto font-body mt-1">
                {gallery[activePhotoIndex].caption}
              </p>
              <span className="text-[11px] text-gold/60 block mt-1">
                {activePhotoIndex + 1} of {gallery.length}
              </span>
            </div>
          </div>

          {/* Navigation Next Button */}
          <button
            onClick={nextPhoto}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-maroon-900/80 border border-gold/60 text-white hover:text-gold transition-colors shadow-lg"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
