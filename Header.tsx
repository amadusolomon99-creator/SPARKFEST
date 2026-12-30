import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  selectedCount: number;
  activePage: 'home' | 'pr';
  onNavigateHome: (sectionId?: string) => void;
  onNavigatePr: () => void;
  onBookNow: () => void;
}

const PRIMARY_NAV = [
  { label: 'About', sectionId: 'about' },
  { label: 'Catering', sectionId: 'catering' },
  { label: 'Cakes', sectionId: 'cakes' },
  { label: 'Decor', sectionId: 'decor' },
  { label: 'Packages', sectionId: 'packages' },
];

const MOBILE_NAV = [
  { label: 'Home', sectionId: 'home' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Food & Catering', sectionId: 'catering' },
  { label: 'Small Chops', sectionId: 'small-chops' },
  { label: 'Cakes & Baking', sectionId: 'cakes' },
  { label: 'Sweets & Desserts', sectionId: 'desserts' },
  { label: 'Decor & Beautification', sectionId: 'decor' },
  { label: 'Entertainment', sectionId: 'entertainment' },
  { label: 'All Services', sectionId: 'services' },
  { label: 'Gallery', sectionId: 'gallery' },
  { label: 'Packages', sectionId: 'packages' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Header({
  selectedCount,
  activePage,
  onNavigateHome,
  onNavigatePr,
  onBookNow,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useLightBar = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        useLightBar
          ? 'bg-[#FAF9F7]/96 backdrop-blur-md border-b border-[#E4DDD6]'
          : 'bg-[#1C151D]/80 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigateHome();
          }}
          className={`font-display text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
            useLightBar ? 'text-[#231F20]' : 'text-white'
          }`}
        >
          Sparkfest
        </a>

        <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Primary navigation">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome(item.sectionId);
              }}
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors underline-offset-4 hover:underline ${
                useLightBar
                  ? 'text-[#5C5458] hover:text-[#231F20]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#pr"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePr();
            }}
            aria-current={activePage === 'pr' ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors underline-offset-4 hover:underline ${
              activePage === 'pr'
                ? useLightBar
                  ? 'text-[#8B1E3F] underline'
                  : 'text-[#F5EBD6] underline'
                : useLightBar
                  ? 'text-[#5C5458] hover:text-[#231F20]'
                  : 'text-white/85 hover:text-white'
            }`}
          >
            PR
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookNow();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#8B1E3F] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#6E1631] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F]"
          >
            {selectedCount > 0 ? `Book Now (${selectedCount})` : 'Book Now'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md md:hidden transition-colors ${
              useLightBar
                ? 'text-[#231F20] hover:bg-[#F2EFEA]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4DDD6] bg-[#FAF9F7] px-5 pb-6 pt-3 md:hidden max-h-[82vh] overflow-y-auto">
          <nav className="grid grid-cols-2 gap-1" aria-label="Mobile navigation">
            {MOBILE_NAV.map((item) => (
              <a
                key={item.sectionId}
                href={`#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigateHome(item.sectionId);
                }}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-[#231F20] hover:bg-[#F2EFEA] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#pr"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigatePr();
              }}
              aria-current={activePage === 'pr' ? 'page' : undefined}
              className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                activePage === 'pr'
                  ? 'bg-[#F6EBEF] text-[#8B1E3F]'
                  : 'text-[#231F20] hover:bg-[#F2EFEA]'
              }`}
            >
              PR
            </a>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookNow();
            }}
            className="mt-4 w-full rounded-md bg-[#8B1E3F] px-5 py-3 text-sm font-medium text-white hover:bg-[#6E1631] transition-colors"
          >
            {selectedCount > 0 ? `Book Now (${selectedCount} selected)` : 'Book Now'}
          </button>
        </div>
      )}
    </header>
  );
}
