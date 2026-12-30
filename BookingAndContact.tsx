import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { CONTACT_INFO, CORE_SERVICES } from '../data/brandData';
import type { CustomCakeSpec } from './CakeRequestModal';

interface SavedInquiry {
  id: string;
  submittedAt: string;
  name: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  services: string[];
}

interface BookingAndContactProps {
  selectedServices: string[];
  onToggleService: (service: string) => void;
  prefillNote: string;
  attachedCake: CustomCakeSpec | null;
  onClearCake: () => void;
  onClearNote: () => void;
  onResetServices: () => void;
}

const STORAGE_KEY = 'sparkfest_inquiries_v1';

export function BookingAndContact({
  selectedServices,
  onToggleService,
  prefillNote,
  attachedCake,
  onClearCake,
  onClearNote,
  onResetServices,
}: BookingAndContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState('Wedding Reception');
  const [location, setLocation] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<SavedInquiry | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<SavedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as SavedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!prefillNote) return;
    setMessage((prev) => {
      if (prev.includes(prefillNote)) return prev;
      return prev ? `${prev}\n${prefillNote}` : prefillNote;
    });
    onClearNote();
  }, [prefillNote, onClearNote]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!eventDate) {
      setError('Please choose your preferred event date.');
      return;
    }
    if (!location.trim()) {
      setError('Please share the city or venue location.');
      return;
    }
    if (!guestCount.trim() || Number(guestCount) <= 0) {
      setError('Please enter an estimated guest count.');
      return;
    }
    if (selectedServices.length === 0) {
      setError('Please select at least one required service.');
      return;
    }

    const inquiry: SavedInquiry = {
      id: `SF-${Date.now().toString().slice(-5)}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      name: name.trim(),
      eventType,
      eventDate,
      guestCount: guestCount.trim(),
      services: [...selectedServices],
    };

    const updated = [inquiry, ...recentInquiries].slice(0, 5);
    setRecentInquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota failures
    }

    setConfirmation(inquiry);
    setName('');
    setPhone('');
    setEmail('');
    setEventDate('');
    setLocation('');
    setGuestCount('');
    setMessage('');
    onClearCake();
    onResetServices();
  };

  return (
    <>
      <section id="booking" className="bg-[#FAF9F7] py-20 lg:py-28 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#8B1E3F] mb-3">Booking & Inquiry</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-[#231F20]">
                Tell us about your celebration and we’ll craft your proposal.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#5C5458]">
                Share your date, guest count, and the services you need. Our event coordinator will respond promptly with a tailored menu, styling direction, and quote.
              </p>

              <div className="mt-8 border-t border-[#E4DDD6] pt-6 space-y-4">
                <p className="text-sm font-semibold text-[#231F20]">What happens next</p>
                <div className="space-y-3 text-sm text-[#5C5458]">
                  <p>01. We review your date availability and requested services.</p>
                  <p>02. You receive a clear, customizable proposal and menu guide.</p>
                  <p>03. Optional cake tasting, styling walkthrough, and playlist briefing.</p>
                </div>
              </div>

              {recentInquiries.length > 0 && (
                <div className="mt-8 border-t border-[#E4DDD6] pt-6">
                  <p className="text-xs font-semibold text-[#231F20] mb-3">
                    Recent Saved Inquiries
                  </p>
                  <div className="space-y-2.5">
                    {recentInquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-lg border border-[#E4DDD6] bg-white px-4 py-3 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2 font-medium text-[#231F20]">
                          <span>{inq.eventType}</span>
                          <span className="text-[#8B1E3F] tabular-nums">{inq.id}</span>
                        </div>
                        <p className="mt-1 text-[#5C5458]">
                          {inq.eventDate} · {inq.guestCount} guests · {inq.services.length} services
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              {confirmation ? (
                <div className="rounded-xl border border-[#E4DDD6] bg-white p-8 sm:p-10">
                  <CheckCircle2 className="h-10 w-10 text-[#8B1E3F]" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#231F20]">
                    Inquiry received — thank you, {confirmation.name}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5458]">
                    Your request reference is{' '}
                    <strong className="text-[#231F20] tabular-nums">{confirmation.id}</strong> for{' '}
                    {confirmation.eventType} on{' '}
                    <strong className="text-[#231F20]">{confirmation.eventDate}</strong> (
                    {confirmation.guestCount} guests). Our coordinator will reach out promptly
                    with availability and a tailored quote.
                  </p>
                  <div className="mt-5 border-t border-[#E4DDD6] pt-4">
                    <p className="text-xs font-medium text-[#231F20] mb-1">Requested services:</p>
                    <p className="text-xs text-[#5C5458]">{confirmation.services.join(' · ')}</p>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="rounded-md bg-[#231F20] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#8B1E3F] transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello Sparkfest! I just submitted inquiry ${confirmation.id} for my ${confirmation.eventType} on ${confirmation.eventDate}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#D8CFC6] px-5 py-2.5 text-sm font-medium text-[#231F20] hover:bg-[#F2EFEA] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-[#8B1E3F]" />
                      Follow Up on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-xl border border-[#E4DDD6] bg-white p-6 sm:p-8 space-y-5"
                >
                  {attachedCake && (
                    <div className="flex items-start justify-between gap-3 rounded-lg bg-[#F6EBEF] border border-[#E5C9D3] p-4 text-xs text-[#231F20]">
                      <div>
                        <p className="font-semibold text-[#8B1E3F]">Custom Cake Spec Attached</p>
                        <p className="mt-1 text-[#5C5458]">
                          {attachedCake.occasion} · {attachedCake.size} · {attachedCake.flavor} ·{' '}
                          {attachedCake.filling}
                          {attachedCake.palette ? ` · Palette: ${attachedCake.palette}` : ''}
                          {attachedCake.inscription
                            ? ` · Topper: "${attachedCake.inscription}"`
                            : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={onClearCake}
                        aria-label="Remove custom cake spec"
                        className="rounded p-1 text-[#5C5458] hover:text-[#231F20]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {error && (
                    <div
                      role="alert"
                      className="rounded-md bg-[#FDF2F2] border border-[#E5B8B8] px-4 py-3 text-sm text-[#8B1E3F]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="text-xs font-medium text-[#231F20]">Full Name *</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tunde Adeyemi"
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-[#231F20]">
                        Phone / WhatsApp *
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="text-xs font-medium text-[#231F20]">Email Address *</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-[#231F20]">Event Date *</span>
                      <input
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block">
                      <span className="text-xs font-medium text-[#231F20]">Event Type *</span>
                      <select
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      >
                        <option>Wedding Reception</option>
                        <option>Traditional Wedding</option>
                        <option>Birthday Party</option>
                        <option>Corporate Event</option>
                        <option>Private Dinner / Soirée</option>
                        <option>Bridal / Baby Shower</option>
                        <option>Gift Box / Pastry Order</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-[#231F20]">
                        Location / Venue *
                      </span>
                      <input
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="City or venue name"
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-[#231F20]">Guest Count *</span>
                      <input
                        type="number"
                        min={1}
                        required
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        placeholder="e.g. 80"
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] tabular-nums focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <div>
                    <span className="text-xs font-medium text-[#231F20] block mb-2.5">
                      Required Services *
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {CORE_SERVICES.map((service) => {
                        const checked = selectedServices.includes(service.id);
                        return (
                          <label
                            key={service.id}
                            className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-medium cursor-pointer transition-colors ${
                              checked
                                ? 'border-[#8B1E3F] bg-[#F6EBEF] text-[#231F20]'
                                : 'border-[#E4DDD6] bg-[#FAF9F7] text-[#5C5458] hover:border-[#C9BFAF]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onToggleService(service.id)}
                              className="h-3.5 w-3.5 accent-[#8B1E3F]"
                            />
                            <span className="truncate">{service.title}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium text-[#231F20]">
                      Message & Event Vision
                    </span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred menu items, cake ideas, theme colors, entertainment preferences, or approximate budget..."
                      className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none resize-y"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#8B1E3F] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#6E1631] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F]"
                  >
                    Submit Booking Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#1C151D] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#F5EBD6] mb-3">Contact Us</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] text-white">
                Ready to plan an event your guests will remember?
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                Speak directly with our catering, bakery, and production team by phone, WhatsApp, or email—or book a consultation with us in Lagos, Nigeria.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center rounded-md bg-[#8B1E3F] px-5 py-3 text-sm font-medium text-white whitespace-nowrap hover:bg-[#6E1631] transition-colors"
                >
                  Request a Quote
                </a>
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Sparkfest! I would love to inquire about catering, cakes, decor, banners, or entertainment for an upcoming event.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm font-medium text-white whitespace-nowrap hover:bg-white/15 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#F5EBD6]" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-start gap-3.5 group"
                >
                  <Phone className="h-5 w-5 text-[#F5EBD6] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-white/60">Phone & Bookings</p>
                    <p className="mt-0.5 text-sm font-medium text-white group-hover:text-[#F5EBD6] transition-colors tabular-nums">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <Mail className="h-5 w-5 text-[#F5EBD6] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-white/60">Email</p>
                    <p className="mt-0.5 text-sm font-medium text-white group-hover:text-[#F5EBD6] transition-colors">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[#F5EBD6] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-white/60">Studio & Tasting Room</p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {CONTACT_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 text-[#F5EBD6] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-white/60">Business Hours</p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {CONTACT_INFO.hours}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-white/60 mb-3">Follow Our Celebrations</p>
                  <div className="flex flex-wrap gap-4 text-sm text-white/85">
                    <a
                      href="#gallery"
                      className="inline-flex items-center gap-1.5 hover:text-[#F5EBD6] transition-colors"
                    >
                      <Instagram className="h-4 w-4" />
                      Instagram
                    </a>
                    <a
                      href="#gallery"
                      className="hover:text-[#F5EBD6] transition-colors"
                    >
                      TikTok
                    </a>
                    <a
                      href="#gallery"
                      className="hover:text-[#F5EBD6] transition-colors"
                    >
                      Facebook
                    </a>
                    <a
                      href="#gallery"
                      className="hover:text-[#F5EBD6] transition-colors"
                    >
                      Pinterest
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <footer className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
            <p className="font-display text-base font-medium text-white">Sparkfest</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href="#catering" className="hover:text-white transition-colors">
                Catering
              </a>
              <a href="#small-chops" className="hover:text-white transition-colors">
                Small Chops
              </a>
              <a href="#cakes" className="hover:text-white transition-colors">
                Cakes
              </a>
              <a href="#desserts" className="hover:text-white transition-colors">
                Desserts
              </a>
              <a href="#decor" className="hover:text-white transition-colors">
                Decor
              </a>
              <a href="#entertainment" className="hover:text-white transition-colors">
                Entertainment
              </a>
            </div>
            <p>© {new Date().getFullYear()} Sparkfest</p>
          </footer>
        </div>
      </section>
    </>
  );
}
