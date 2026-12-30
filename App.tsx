import { useCallback, useEffect, useRef, useState } from 'react';
import { BakeryAndSweets } from './components/BakeryAndSweets';
import { BookingAndContact } from './components/BookingAndContact';
import { CakeRequestModal, type CustomCakeSpec } from './components/CakeRequestModal';
import { CulinaryShowcase } from './components/CulinaryShowcase';
import { DecorAndEntertainment } from './components/DecorAndEntertainment';
import { Header } from './components/Header';
import { HeroAndAbout } from './components/HeroAndAbout';
import { PackagesAndProof } from './components/PackagesAndProof';
import { PrPage } from './components/PrPage';
import { ServicesAndGallery } from './components/ServicesAndGallery';
import type { EventPackage } from './data/brandData';

const PR_HASHES = new Set([
  '#pr',
  '#press-releases',
  '#media-contacts',
]);

const HOME_HASHES = new Set([
  '',
  '#home',
  '#about',
  '#catering',
  '#small-chops',
  '#cakes',
  '#desserts',
  '#decor',
  '#entertainment',
  '#services',
  '#gallery',
  '#packages',
  '#booking',
  '#contact',
]);

type PageMeta = {
  title: string;
  description: string;
  url: string;
};

const DEFAULT_HOME_META: PageMeta = {
  title: 'Sparkfest — Events, Catering & Decor | sparkfest.com',
  description:
    'Complete event catering, small chops, custom cakes, desserts, venue decor, banners decorations, and live entertainment in Lagos, Nigeria.',
  url: 'https://sparkfest.com/',
};

const DEFAULT_PR_META: PageMeta = {
  title: 'Press & Media | Sparkfest — sparkfest.com',
  description:
    'Official press information, media contacts, and contract details for Sparkfest events, catering, decor, and entertainment in Lagos, Nigeria.',
  url: 'https://sparkfest.com/#pr',
};

const HASH_METADATA: Record<string, PageMeta> = {
  '': DEFAULT_HOME_META,
  '#home': DEFAULT_HOME_META,
  '#about': {
    title: 'About Sparkfest | Events & Catering — sparkfest.com',
    description:
      'Discover Sparkfest, a full-service event and food brand in Lagos delivering seamless catering, decor, baking, and entertainment for every occasion.',
    url: 'https://sparkfest.com/#about',
  },
  '#catering': {
    title: 'Food & Catering | Sparkfest — sparkfest.com',
    description:
      'Freshly prepared Nigerian and continental catering menus for weddings, birthdays, corporate events, and private celebrations in Lagos.',
    url: 'https://sparkfest.com/#catering',
  },
  '#small-chops': {
    title: 'Small Chops & Trays | Sparkfest — sparkfest.com',
    description:
      'Crisp, crowd-pleasing small chops platters and customizable event trays served hot for parties, receptions, and corporate gatherings in Lagos.',
    url: 'https://sparkfest.com/#small-chops',
  },
  '#cakes': {
    title: 'Custom Cakes & Baking | Sparkfest — sparkfest.com',
    description:
      'Bespoke wedding, birthday, and celebration cakes baked fresh with rich flavors and custom designs. Request your cake design online with Sparkfest.',
    url: 'https://sparkfest.com/#cakes',
  },
  '#desserts': {
    title: 'Snacks, Sweets & Desserts | Sparkfest — sparkfest.com',
    description:
      'Beautifully styled dessert tables, decorated snacks, and sweet treats crafted to match your celebration theme and delight guests of all ages.',
    url: 'https://sparkfest.com/#desserts',
  },
  '#decor': {
    title: 'Event Decor & Banners | Sparkfest — sparkfest.com',
    description:
      'Complete venue beautification, floral styling, backdrops, photo walls, and custom banners decorations tailored to your celebration in Lagos.',
    url: 'https://sparkfest.com/#decor',
  },
  '#entertainment': {
    title: 'Live Entertainment | Sparkfest — sparkfest.com',
    description:
      'High-energy DJs, sound, lighting, MCs, and live entertainment packages that keep every celebration lively and memorable from start to finish.',
    url: 'https://sparkfest.com/#entertainment',
  },
  '#services': {
    title: 'Our Services | Sparkfest — sparkfest.com',
    description:
      'Explore all 10 Sparkfest services—from catering, small chops, cakes, and desserts to venue decor, entertainment, and banners decorations.',
    url: 'https://sparkfest.com/#services',
  },
  '#gallery': {
    title: 'Event Gallery | Sparkfest — sparkfest.com',
    description:
      'Browse real highlights of Sparkfest weddings, banquet spreads, small chops platters, bespoke cakes, dessert tables, and live stage moments.',
    url: 'https://sparkfest.com/#gallery',
  },
  '#packages': {
    title: 'Event Packages | Sparkfest — sparkfest.com',
    description:
      'Choose from flexible event bundles combining catering, small chops, cakes, decor, and entertainment. Request a tailored quote from Sparkfest.',
    url: 'https://sparkfest.com/#packages',
  },
  '#booking': {
    title: 'Book an Event | Sparkfest — sparkfest.com',
    description:
      'Submit your event date, guest count, and selected services to request a custom quote from Sparkfest for your upcoming celebration in Lagos.',
    url: 'https://sparkfest.com/#booking',
  },
  '#contact': {
    title: 'Contact Sparkfest | Lagos Events — sparkfest.com',
    description:
      'Reach Sparkfest by phone, WhatsApp (08083663052), or email (amadusolomon99@gmail.com) to plan your next celebration or corporate event in Lagos.',
    url: 'https://sparkfest.com/#contact',
  },
  '#pr': DEFAULT_PR_META,
  '#press-releases': {
    title: 'Press Releases | Sparkfest — sparkfest.com',
    description:
      'Access official press release information and media inquiries from Sparkfest in Lagos, Nigeria via sparkfest.com.',
    url: 'https://sparkfest.com/#press-releases',
  },
  '#media-contacts': {
    title: 'Media Contacts & Contracts | Sparkfest — sparkfest.com',
    description:
      'Contact Sparkfest for press features, media partnerships, contracts information, and official brand inquiries in Lagos, Nigeria.',
    url: 'https://sparkfest.com/#media-contacts',
  },
};

function setMetaTag(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

function getInitialHash(): string {
  if (typeof window !== 'undefined') {
    return window.location.hash;
  }
  return '';
}

function getInitialPage(): 'home' | 'pr' {
  if (typeof window !== 'undefined' && PR_HASHES.has(window.location.hash)) {
    return 'pr';
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'pr'>(getInitialPage);
  const [activeHash, setActiveHash] = useState<string>(getInitialHash);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [prefillNote, setPrefillNote] = useState('');
  const [isCakeModalOpen, setIsCakeModalOpen] = useState(false);
  const [attachedCake, setAttachedCake] = useState<CustomCakeSpec | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const meta =
      HASH_METADATA[activeHash] ??
      (activePage === 'pr' ? DEFAULT_PR_META : DEFAULT_HOME_META);

    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[property="og:url"]', 'content', meta.url);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
    setMetaTag('meta[name="twitter:url"]', 'content', meta.url);
    setMetaTag('link[rel="canonical"]', 'href', meta.url);
  }, [activePage, activeHash]);

  useEffect(() => {
    const onHashChange = () => {
      const nextHash = window.location.hash;
      setActiveHash(nextHash);
      if (PR_HASHES.has(nextHash)) {
        setActivePage('pr');
      } else if (HOME_HASHES.has(nextHash)) {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      const wasPr = activePage === 'pr';
      setActivePage('home');
      if (sectionId && sectionId !== 'home') {
        const nextHash = `#${sectionId}`;
        setActiveHash(nextHash);
        window.history.pushState(null, '', nextHash);
        if (wasPr) {
          window.setTimeout(() => scrollToSection(sectionId), 60);
        } else {
          scrollToSection(sectionId);
        }
      } else {
        setActiveHash('#home');
        window.history.pushState(null, '', '#home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activePage, scrollToSection]
  );

  const handleNavigatePr = useCallback(() => {
    setActivePage('pr');
    setActiveHash('#pr');
    window.history.pushState(null, '', '#pr');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToBooking = useCallback(() => {
    if (activePage === 'pr') {
      handleNavigateHome('booking');
      return;
    }
    scrollToSection('booking');
  }, [activePage, handleNavigateHome, scrollToSection]);

  const handleToggleService = useCallback(
    (serviceId: string) => {
      setSelectedServices((prev) => {
        const exists = prev.includes(serviceId);
        if (exists) {
          showToast(`Removed ${serviceId} from your inquiry.`);
          return prev.filter((s) => s !== serviceId);
        }
        showToast(`Added ${serviceId} to your inquiry.`);
        return [...prev, serviceId];
      });
    },
    [showToast]
  );

  const handleSelectServiceAndScroll = useCallback(
    (serviceId: string, note?: string) => {
      setSelectedServices((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
      if (note) {
        setPrefillNote(note);
      }
      showToast(`Added ${serviceId} to your inquiry.`);
      scrollToBooking();
    },
    [scrollToBooking, showToast]
  );

  const handleSelectPackage = useCallback(
    (pkg: EventPackage) => {
      setSelectedServices((prev) => {
        const merged = new Set([...prev, ...pkg.servicesToSelect]);
        return Array.from(merged);
      });
      setPrefillNote(
        `Requesting a quote for the ${pkg.name} package (${pkg.guestScale}).`
      );
      showToast(`Loaded ${pkg.name} package into your inquiry.`);
      scrollToBooking();
    },
    [scrollToBooking, showToast]
  );

  const handleAttachCakeSpec = useCallback(
    (spec: CustomCakeSpec) => {
      setAttachedCake(spec);
      setSelectedServices((prev) =>
        prev.includes('Custom Cakes & Baking') ? prev : [...prev, 'Custom Cakes & Baking']
      );
      const summary = `Custom Cake Request: ${spec.occasion}, ${spec.size}, ${spec.flavor} with ${spec.filling}. Palette: ${spec.palette || 'Open'}${
        spec.inscription ? `, Inscription: "${spec.inscription}"` : ''
      }${spec.notes ? `. Notes: ${spec.notes}` : ''}`;
      setPrefillNote(summary);
      showToast('Custom cake design attached to your booking inquiry.');
      scrollToBooking();
    },
    [scrollToBooking, showToast]
  );

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#231F20]">
      <Header
        selectedCount={selectedServices.length}
        activePage={activePage}
        onNavigateHome={handleNavigateHome}
        onNavigatePr={handleNavigatePr}
        onBookNow={scrollToBooking}
      />

      {activePage === 'pr' ? (
        <main>
          <PrPage onNavigateHome={handleNavigateHome} onShowToast={showToast} />
        </main>
      ) : (
        <main>
          <HeroAndAbout onBookNow={scrollToBooking} />

          <CulinaryShowcase onSelectService={handleSelectServiceAndScroll} />

          <BakeryAndSweets
            onOpenCakeModal={() => setIsCakeModalOpen(true)}
            onSelectService={handleSelectServiceAndScroll}
          />

          <DecorAndEntertainment onSelectService={handleSelectServiceAndScroll} />

          <ServicesAndGallery
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            onJumpToBooking={scrollToBooking}
          />

          <PackagesAndProof onSelectPackage={handleSelectPackage} />

          <BookingAndContact
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            prefillNote={prefillNote}
            attachedCake={attachedCake}
            onClearCake={() => setAttachedCake(null)}
            onClearNote={() => setPrefillNote('')}
            onResetServices={() => setSelectedServices([])}
          />
        </main>
      )}

      <CakeRequestModal
        isOpen={isCakeModalOpen}
        onClose={() => setIsCakeModalOpen(false)}
        onAttachSpec={handleAttachCakeSpec}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-md bg-[#1C151D] px-5 py-3 text-sm font-medium text-white shadow-lg border border-white/15 whitespace-nowrap max-w-[92vw] truncate"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
