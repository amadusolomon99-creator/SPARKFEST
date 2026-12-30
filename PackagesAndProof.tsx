import { Check } from 'lucide-react';
import { EVENT_PACKAGES, type EventPackage } from '../data/brandData';

interface PackagesAndProofProps {
  onSelectPackage: (pkg: EventPackage) => void;
}

export function PackagesAndProof({ onSelectPackage }: PackagesAndProofProps) {
  return (
    <section id="packages" className="bg-[#FAF9F7] py-20 lg:py-28 border-b border-[#E4DDD6]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#8B1E3F] mb-3">Flexible Packages</p>
          <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
            Curated bundles built to scale with your guest list.
          </h2>
          <p className="mt-3 text-[15px] text-[#5C5458]">
            Every starting package can be tailored around your exact headcount, dietary needs, venue, and creative vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EVENT_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col rounded-xl p-7 transition-colors ${
                pkg.featured
                  ? 'bg-[#1C151D] text-white border border-[#1C151D]'
                  : 'bg-white text-[#231F20] border border-[#E4DDD6]'
              }`}
            >
              <p className={`text-xs font-medium ${pkg.featured ? 'text-[#F5EBD6]' : 'text-[#8B1E3F]'}`}>
                {pkg.category} · {pkg.guestScale}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">
                {pkg.name}
              </h3>
              <p className={`mt-2 text-sm leading-relaxed ${pkg.featured ? 'text-white/75' : 'text-[#5C5458]'}`}>
                {pkg.description}
              </p>

              <ul
                className={`mt-6 space-y-2.5 text-sm flex-1 border-t pt-5 ${
                  pkg.featured ? 'border-white/15 text-white/85' : 'border-[#E4DDD6] text-[#5C5458]'
                }`}
              >
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        pkg.featured ? 'text-[#F5EBD6]' : 'text-[#8B1E3F]'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className={`mt-7 w-full rounded-md px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  pkg.featured
                    ? 'bg-[#8B1E3F] text-white hover:bg-[#6E1631]'
                    : 'bg-[#231F20] text-white hover:bg-[#8B1E3F]'
                }`}
              >
                Request a Quote
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
