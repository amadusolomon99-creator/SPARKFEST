import { ArrowRight } from 'lucide-react';
import { HERO_VIDEO } from '../data/brandData';

interface HeroAndAboutProps {
  onBookNow: () => void;
}

const BRAND_PILLARS = [
  {
    index: '01.',
    title: 'Creative Direction',
    description: 'Every menu, cake silhouette, floral archway, and playlist is tailored to your personality rather than pulled from a generic template.',
  },
  {
    index: '02.',
    title: 'Uncompromising Quality',
    description: 'Fresh ingredients, small-batch baking, crisp morning prep, and venue-grade audio equipment ensure every detail holds up from first welcome to last song.',
  },
  {
    index: '03.',
    title: 'Calm Professionalism',
    description: 'One dedicated event house manages timing, plating, setup, soundchecks, and breakdown so you can stay completely present with your guests.',
  },
  {
    index: '04.',
    title: 'Reliable Execution',
    description: 'Clear contracts, punctual arrival, backup equipment, and honest communication give hosts genuine peace of mind for milestone occasions.',
  },
];

export function HeroAndAbout({ onBookNow }: HeroAndAboutProps) {
  return (
    <>
      <section id="home" className="relative bg-[#1C151D] text-white">
        <div className="relative min-h-[620px] lg:min-h-[700px] flex items-end overflow-hidden">
          <video
            src={HERO_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Sparkfest event showcase featuring live performances, DJ, celebration lighting, wedding dance, cakes, flowers, and catering"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1C151D]/90 via-[#1C151D]/48 to-[#1C151D]/38"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8 pb-16 pt-32 lg:pb-24 lg:pt-40">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#F5EBD6] tracking-wide mb-4">
                Event Catering · Small Chops · Cakes & Sweets · Decor · Live Entertainment
              </p>
              <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-white">
                Creating moments, elevating experiences, making every detail unforgettable.
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-white/85">
                We bring gourmet catering, crowd-favorite small chops, bespoke cakes, luxury dessert tables, full venue beautification, and vibrant live entertainment together under one creative roof.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookNow}
                  className="inline-flex items-center gap-2 rounded-md bg-[#8B1E3F] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#6E1631] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-md border border-white/40 bg-white/10 px-6 py-3 text-sm font-medium text-white whitespace-nowrap backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  View Services
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center px-2 py-3 text-sm font-medium text-[#F5EBD6] whitespace-nowrap underline underline-offset-4 hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>

      </section>

      <section id="about" className="bg-[#FAF9F7] py-20 lg:py-28 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#8B1E3F] mb-3">About Sparkfest</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
                Crafted for joyful gatherings that run like clockwork.
              </h2>
              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#5C5458]">
                Planning a wedding, milestone birthday, corporate summit, or intimate dinner usually means juggling six separate vendors and hoping their styles and schedules align. Sparkfest was founded to change that.
              </p>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5C5458]">
                Our chefs, pastry artists, small chops specialists, floral designers, venue stylists, MCs, and musicians work side by side from your very first tasting to the final encore—bringing warmth, creativity, and reliable hospitality to every table.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-[#5C5458] border-t border-[#E4DDD6] pt-6">
                <span>Weddings & Traditional Ceremonies</span>
                <span aria-hidden="true">·</span>
                <span>Birthdays & Private Dinners</span>
                <span aria-hidden="true">·</span>
                <span>Corporate Galas & Launches</span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {BRAND_PILLARS.map((pillar) => (
                <div key={pillar.index} className="border-t border-[#E4DDD6] pt-6">
                  <p className="font-display text-sm font-semibold text-[#B8862D] tabular-nums">
                    {pillar.index}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#231F20]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5458]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
