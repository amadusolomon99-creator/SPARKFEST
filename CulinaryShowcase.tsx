import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CATERING_MENU,
  IMAGES,
  SMALL_CHOPS_ITEMS,
  SMALL_CHOPS_PACKAGES,
} from '../data/brandData';
import { EditorialImage } from './EditorialImage';

interface CulinaryShowcaseProps {
  onSelectService: (service: string, note?: string) => void;
}

const MENU_FILTERS = ['All', 'Main Dishes', 'Finger Foods', 'Refreshments', 'Pastries'] as const;
type MenuFilter = (typeof MENU_FILTERS)[number];

export function CulinaryShowcase({ onSelectService }: CulinaryShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<MenuFilter>('All');

  const filteredMenu =
    activeFilter === 'All'
      ? CATERING_MENU
      : CATERING_MENU.filter((item) => item.category === activeFilter);

  return (
    <>
      <section id="catering" className="bg-[#F2EFEA] py-20 lg:py-28 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-14">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#8B1E3F] mb-3">Food & Catering</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
                Generous feasts cooked fresh and served with grace.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5C5458]">
                From fragrant celebration rice and heritage soups to continental carving stations, finger foods, warm pastries, and chilled botanical drinks, our catering team scales effortlessly for weddings, birthdays, corporate events, and private dinners.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2 text-xs text-[#5C5458]">
                <span>Buffet & Plated Service</span>
                <span aria-hidden="true">·</span>
                <span>Live Grill Stations</span>
                <span aria-hidden="true">·</span>
                <span>Uniformed Waitstaff</span>
                <span aria-hidden="true">·</span>
                <span>Dietary Options Available</span>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onSelectService('Event Catering', 'Interested in full event catering menu and tasting options.')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#8B1E3F] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#6E1631]"
                >
                  Request Catering Menu
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 group">
              <EditorialImage
                src={IMAGES.cateringSpread}
                alt="Abundant event catering table with spiced rice, grilled meats, plantain, fresh salads, artisan bread, and chilled botanical drinks"
                aspectClass="aspect-[4/3] lg:h-full"
                className="rounded-xl"
                fallbackLabel="Event Catering Spread"
              />
            </div>
          </div>

          <div className="border-t border-[#E4DDD6] pt-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h3 className="font-display text-2xl font-semibold text-[#231F20]">
                Signature Menu Highlights
              </h3>
              <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E9E3DC] p-1">
                {MENU_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      activeFilter === filter
                        ? 'bg-white text-[#231F20] shadow-xs'
                        : 'text-[#5C5458] hover:text-[#231F20]'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
              {filteredMenu.map((item) => (
                <article key={item.id} className="border-t border-[#D8CFC6] pt-5 flex flex-col">
                  <p className="text-xs font-medium text-[#8B1E3F] mb-2">{item.category}</p>
                  <h4 className="font-display text-lg font-semibold leading-snug text-[#231F20]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5458] flex-1">
                    {item.description}
                  </p>
                  <p className="mt-4 text-xs text-[#5C5458]">{item.occasions}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="small-chops" className="bg-[#FAF9F7] py-20 lg:py-28 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-16">
            <div className="lg:col-span-6 order-2 lg:order-1 group">
              <EditorialImage
                src={IMAGES.smallChops}
                alt="Golden party small chops platter featuring samosas, spring rolls, fluffy puff-puff, flaky meat pies, sausage rolls, and spicy glazed chicken wings"
                aspectClass="aspect-[4/3] lg:h-full"
                className="rounded-xl"
                fallbackLabel="Signature Small Chops Platter"
              />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#8B1E3F] mb-3">Small Chops</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
                Crisp, warm, and gone before the first toast ends.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5C5458]">
                Our small chops kitchen fries and bakes in small batches right before delivery so every samosa, spring roll, puff-puff, meat pie, sausage roll, and glazed chicken wing arrives golden, aromatic, and ready to impress.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 border-t border-[#E4DDD6] pt-6">
                {SMALL_CHOPS_ITEMS.slice(0, 6).map((item) => (
                  <div key={item.name}>
                    <h3 className="text-sm font-semibold text-[#231F20]">{item.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5458]">{item.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E4DDD6] pt-4">
                {SMALL_CHOPS_ITEMS.slice(6).map((item) => (
                  <div key={item.name}>
                    <h3 className="text-sm font-semibold text-[#231F20]">{item.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5458]">{item.style}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#E4DDD6] pt-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#231F20]">
                  Small Chops Packages
                </h3>
                <p className="mt-1 text-sm text-[#5C5458]">
                  All trays and boxes can be customized with extra wings, dietary swaps, or custom branding. Request a tailored quote for your guest count.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SMALL_CHOPS_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className={`flex flex-col rounded-xl p-6 transition-colors ${
                    pkg.featured
                      ? 'bg-[#1C151D] text-white'
                      : 'bg-[#F2EFEA] text-[#231F20] border border-[#E4DDD6]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold">{pkg.name}</h4>
                  </div>
                  <p className={`mt-1 text-xs font-medium ${pkg.featured ? 'text-[#F5EBD6]' : 'text-[#8B1E3F]'}`}>
                    {pkg.serves}
                  </p>

                  <ul className={`mt-5 space-y-2.5 text-sm flex-1 border-t pt-5 ${pkg.featured ? 'border-white/15 text-white/85' : 'border-[#E4DDD6] text-[#5C5458]'}`}>
                    {pkg.contents.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check className={`h-4 w-4 shrink-0 mt-0.5 ${pkg.featured ? 'text-[#F5EBD6]' : 'text-[#8B1E3F]'}`} />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(
                        'Small Chops',
                        `Interested in the ${pkg.name} (${pkg.serves}).`
                      )
                    }
                    className={`mt-6 w-full rounded-md px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                      pkg.featured
                        ? 'bg-[#8B1E3F] text-white hover:bg-[#6E1631]'
                        : 'bg-[#231F20] text-white hover:bg-[#8B1E3F]'
                    }`}
                  >
                    Select Package
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
