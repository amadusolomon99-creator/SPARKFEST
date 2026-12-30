import { useEffect, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import {
  CORE_SERVICES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/brandData';
import { EditorialImage } from './EditorialImage';

interface ServicesAndGalleryProps {
  selectedServices: string[];
  onToggleService: (serviceId: string) => void;
  onJumpToBooking: () => void;
}

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Food & Catering',
  'Small Chops',
  'Cakes & Desserts',
  'Decor & Venues',
  'Entertainment',
];

export function ServicesAndGallery({
  selectedServices,
  onToggleService,
  onJumpToBooking,
}: ServicesAndGalleryProps) {
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  return (
    <>
      <section id="services" className="bg-[#FAF9F7] py-20 lg:py-28 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#8B1E3F] mb-3">All Services</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
                Choose a single specialty or combine everything under one roof.
              </h2>
              <p className="mt-3 text-[15px] text-[#5C5458]">
                Click any service below to include it directly in your inquiry quote.
              </p>
            </div>
            {selectedServices.length > 0 && (
              <button
                type="button"
                onClick={onJumpToBooking}
                className="rounded-md bg-[#8B1E3F] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#6E1631] transition-colors"
              >
                Review Quote ({selectedServices.length})
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SERVICES.map((service) => {
              const isSelected = selectedServices.includes(service.id);
              return (
                <article
                  key={service.id}
                  className={`flex flex-col rounded-xl p-6 transition-colors border ${
                    isSelected
                      ? 'bg-[#F6EBEF] border-[#8B1E3F]'
                      : 'bg-white border-[#E4DDD6] hover:border-[#C9BFAF]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-[#B8862D] tabular-nums">
                      {service.index}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        isSelected
                          ? 'bg-[#8B1E3F] text-white hover:bg-[#6E1631]'
                          : 'bg-[#F2EFEA] text-[#231F20] hover:bg-[#E4DDD6]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          Add to Quote
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#231F20]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5458] flex-1">
                    {service.description}
                  </p>
                  <p className="mt-5 pt-4 border-t border-[#E4DDD6]/80 text-xs text-[#5C5458]">
                    {service.highlights}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-[#F2EFEA] py-20 lg:py-28 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-[#8B1E3F] mb-3">Event Gallery</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
                From kitchens and cake stands to illuminated dancefloors.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E9E3DC] p-1">
              {GALLERY_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setGalleryFilter(filter)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    galleryFilter === filter
                      ? 'bg-white text-[#231F20] shadow-xs'
                      : 'text-[#5C5458] hover:text-[#231F20]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left rounded-xl overflow-hidden bg-white border border-[#E4DDD6] transition-colors hover:border-[#C9BFAF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F]"
              >
                <EditorialImage
                  src={item.image}
                  alt={item.title}
                  aspectClass="aspect-[4/3]"
                  fallbackLabel={item.title}
                />
                <div className="p-5">
                  <p className="text-xs text-[#8B1E3F] font-medium">
                    {item.category} · {item.eventType}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#231F20]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C5458]">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C151D]/85 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="w-full max-w-4xl rounded-xl overflow-hidden bg-[#FAF9F7] border border-[#E4DDD6]">
            <div className="relative">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[65vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 rounded-md bg-[#1C151D]/80 p-2 text-white hover:bg-[#8B1E3F] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#8B1E3F]">
                  {lightboxItem.category} · {lightboxItem.eventType}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#231F20]">
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#5C5458]">{lightboxItem.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxItem(null);
                  onJumpToBooking();
                }}
                className="rounded-md bg-[#8B1E3F] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#6E1631] transition-colors"
              >
                Book Similar Setup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
