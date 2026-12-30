import { ArrowRight } from 'lucide-react';
import { DECOR_CAPABILITIES, ENTERTAINMENT_OPTIONS, IMAGES } from '../data/brandData';
import { EditorialImage } from './EditorialImage';

interface DecorAndEntertainmentProps {
  onSelectService: (service: string, note?: string) => void;
}

export function DecorAndEntertainment({ onSelectService }: DecorAndEntertainmentProps) {
  return (
    <>
      <section id="decor" className="bg-[#F2EFEA] py-20 lg:py-28 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#8B1E3F] mb-3">
                Event Decoration & Venue Beautification
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
                Spaces transformed from blank halls into warm, breathtaking memories.
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() =>
                  onSelectService('Venue Beautification', 'Interested in full venue styling, florals, and backdrop design.')
                }
                className="inline-flex items-center gap-2 rounded-md bg-[#231F20] px-5 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#8B1E3F]"
              >
                Book Styling Consultation
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 group">
              <EditorialImage
                src={IMAGES.decorVenue}
                alt="Decorated event hall featuring tall floral centerpieces, draped curtains, white dining chairs, candlelit gold cocktail tables, and marble floors"
                aspectClass="aspect-[3/4] lg:h-full"
                className="rounded-xl"
                fallbackLabel="Venue Beautification & Styling"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {DECOR_CAPABILITIES.map((cap) => (
                <div key={cap.index} className="border-t border-[#D8CFC6] pt-5">
                  <p className="font-display text-sm font-semibold text-[#B8862D] tabular-nums">
                    {cap.index}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#231F20]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5458]">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="entertainment" className="bg-[#1C151D] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-14">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#F5EBD6] mb-3">
                Music, Entertainment & Live Performances
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-white">
                Sound, rhythm, and stage presence that keep every guest on their feet.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-white/75">
                Great food gathers people together—great entertainment turns a dinner into a legend. We curate DJs, live singers, saxophonists, cultural dancers, charismatic MCs, and concert-grade audio and lighting tailored to the mood of every hour.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService('Entertainment & Sound', 'Interested in DJ, live band/vocalist, MC, and lighting options.')
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-[#8B1E3F] px-5 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#6E1631]"
                >
                  Build Your Lineup
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 group">
              <EditorialImage
                src={IMAGES.entertainment}
                alt="Live DJ sound booth with mixer, laptop, PA speaker on stand, haze, and vibrant amber and blue stage lighting"
                aspectClass="aspect-[3/4] sm:aspect-[4/3] lg:aspect-[4/3] lg:max-h-[520px]"
                className="rounded-xl"
                fallbackLabel="Live Entertainment & Stage Production"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 border-t border-white/15 pt-12">
            {ENTERTAINMENT_OPTIONS.map((option) => (
              <div key={option.index} className="border-t border-white/15 pt-5">
                <p className="font-display text-sm font-semibold text-[#F5EBD6] tabular-nums">
                  {option.index}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {option.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {option.description}
                </p>
                <p className="mt-4 text-xs text-[#F5EBD6]/80">{option.includes}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
