import { ArrowRight } from 'lucide-react';
import { CAKE_CATEGORIES, CAKE_FLAVORS, IMAGES, SWEET_TREATS } from '../data/brandData';
import { EditorialImage } from './EditorialImage';

interface BakeryAndSweetsProps {
  onOpenCakeModal: () => void;
  onSelectService: (service: string, note?: string) => void;
}

export function BakeryAndSweets({ onOpenCakeModal, onSelectService }: BakeryAndSweetsProps) {
  return (
    <>
      <section id="cakes" className="bg-[#F2EFEA] py-20 lg:py-28 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#8B1E3F] mb-3">Cakes & Baking</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
                Centerpiece cakes baked from scratch and sculpted to your story.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5C5458]">
                Whether you envision a romantic three-tier floral wedding cake, a playful milestone birthday design, or freshly baked pastries and cupcakes, our pastry studio combines rich crumb textures with gallery-worthy finishes.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#E4DDD6] pt-6">
                {CAKE_CATEGORIES.map((cake) => (
                  <div key={cake.title}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[#231F20]">
                        {cake.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#8B1E3F]">
                      {cake.leadTime}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C5458]">
                      {cake.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenCakeModal}
                  className="inline-flex items-center gap-2 rounded-md bg-[#8B1E3F] px-5 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#6E1631]"
                >
                  Request Custom Cake Design
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectService('Custom Cakes & Baking', 'Interested in cupcake boxes and pastry platters.')}
                  className="text-sm font-medium text-[#231F20] underline underline-offset-4 hover:text-[#8B1E3F] transition-colors whitespace-nowrap"
                >
                  Order Cupcakes & Pastries
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="group flex-1">
                <EditorialImage
                  src={IMAGES.cakesBakery}
                  alt="Three-tier ivory buttercream wedding cake decorated with pressed edible flowers, figs, berries, gold leaf, and matching cupcakes and pastries"
                  aspectClass="aspect-[4/3] lg:h-full"
                  className="rounded-xl"
                  fallbackLabel="Artisanal Celebration Cakes"
                />
              </div>

              <div className="border-t border-[#D8CFC6] pt-4">
                <p className="text-xs font-medium text-[#231F20] mb-1.5">Signature Sponge Flavors</p>
                <p className="text-xs leading-relaxed text-[#5C5458]">
                  {CAKE_FLAVORS.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="desserts" className="bg-[#FAF9F7] py-20 lg:py-28 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-14">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#8B1E3F] mb-3">
                Decorated Snacks, Sweets & Desserts
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
                Artfully styled treats crafted for dessert tables, gifts, and brands.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[15px] sm:text-base leading-relaxed text-[#5C5458]">
                Every cookie, glazed doughnut, fudgy brownie, macaron, and ribbon-tied dessert box is coordinated with your event palette—making them equally irresistible as a reception centerpiece, personal gift, or corporate hamper.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 group">
              <EditorialImage
                src={IMAGES.dessertsSweetsSection}
                alt="Styled luxury dessert and sweet table with glazed berry doughnuts, chocolate brownies, floral sugar cookies, macarons, and ribbon-tied gift boxes"
                aspectClass="aspect-[4/3] lg:h-full"
                className="rounded-xl"
                fallbackLabel="Luxury Dessert Table & Gift Boxes"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {SWEET_TREATS.map((treat) => (
                <article key={treat.title} className="border-t border-[#E4DDD6] pt-5 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#231F20]">
                      {treat.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5458] flex-1">
                    {treat.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-xs text-[#5C5458]">{treat.idealFor}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectService(
                          'Desserts & Sweets',
                          `Interested in ${treat.title}.`
                        )
                      }
                      className="text-xs font-medium text-[#231F20] underline underline-offset-4 hover:text-[#8B1E3F] whitespace-nowrap transition-colors"
                    >
                      Inquire
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
