import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/brandData';

interface PrPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onShowToast: (message: string) => void;
}

const PR_STORAGE_KEY = 'sparkfest_media_inquiries_v1';

export function PrPage({ onNavigateHome, onShowToast }: PrPageProps) {
  const [name, setName] = useState('');
  const [outlet, setOutlet] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Press & Media Interview');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleMediaSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!details.trim()) {
      setError('Please briefly describe your media, press, or contract inquiry.');
      return;
    }

    const refId = `SF-PR-${Date.now().toString().slice(-4)}`;
    try {
      const rawParsed: unknown = JSON.parse(localStorage.getItem(PR_STORAGE_KEY) || '[]');
      const existing = Array.isArray(rawParsed) ? rawParsed : [];
      localStorage.setItem(
        PR_STORAGE_KEY,
        JSON.stringify([
          {
            id: refId,
            name: name.trim(),
            outlet: outlet.trim(),
            email: email.trim(),
            inquiryType,
            details: details.trim(),
            submittedAt: new Date().toISOString(),
          },
          ...existing,
        ].slice(0, 10))
      );
    } catch {
      // ignore storage errors
    }

    setSubmittedRef(refId);
    setName('');
    setOutlet('');
    setEmail('');
    setDetails('');
    onShowToast(`Media inquiry ${refId} saved.`);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#231F20]">
      <section className="bg-[#1C151D] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/10">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#F5EBD6] hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Sparkfest Home
          </button>

          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#F5EBD6] mb-3">
              Public Relations · Newsroom · Media Desk
            </p>
            <h1 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-white">
              Stories and official press resources from Sparkfest.
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
              <a
                href="#media-contacts"
                className="rounded-md bg-[#8B1E3F] px-5 py-2.5 font-medium text-white whitespace-nowrap hover:bg-[#6E1631] transition-colors"
              >
                Media Contacts
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="press-releases" className="bg-[#FAF9F7] py-10 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8B1E3F]">Press Releases</p>
          </div>
        </div>
      </section>

      <section id="media-contacts" className="bg-[#F2EFEA] py-20 lg:py-24 border-b border-[#E4DDD6]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#8B1E3F] mb-2">
                Media Contacts & Contracts Information
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.4rem)] font-semibold leading-[1.15] text-[#231F20]">
                Direct press desk & partnership agreements.
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5C5458]">
                Reach our communications team for editorial interviews, event coverage approvals, sponsor partnerships, and formal media contracts. We typically respond to press inquiries within one business day.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#E4DDD6] pt-6">
                <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-start gap-3 group">
                  <Mail className="h-5 w-5 text-[#8B1E3F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#5C5458]">Press & Contracts Email</p>
                    <p className="text-sm font-medium text-[#231F20] group-hover:text-[#8B1E3F] transition-colors">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <a href={CONTACT_INFO.phoneHref} className="flex items-start gap-3 group">
                  <Phone className="h-5 w-5 text-[#8B1E3F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#5C5458]">Phone & Press Line</p>
                    <p className="text-sm font-medium text-[#231F20] tabular-nums group-hover:text-[#8B1E3F] transition-colors">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#8B1E3F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#5C5458]">Headquarters</p>
                    <p className="text-sm font-medium text-[#231F20]">{CONTACT_INFO.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#E4DDD6] pt-6 space-y-2 text-xs leading-relaxed text-[#5C5458]">
                <p className="font-semibold text-[#231F20] text-sm">
                  Media Contracts & Usage Terms
                </p>
                <p>
                  All commercial event sponsorships, media coverage agreements, photography licensing, and brand collaborations are issued in writing prior to event dates.
                </p>
                <p>
                  Accredited press and editorial publications may use downloadable Sparkfest press materials with credit to Sparkfest, Lagos, Nigeria.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedRef ? (
                <div className="rounded-xl border border-[#E4DDD6] bg-white p-8 sm:p-10">
                  <CheckCircle2 className="h-10 w-10 text-[#8B1E3F]" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#231F20]">
                    Media inquiry received.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5458]">
                    Your reference number is{' '}
                    <strong className="text-[#231F20] tabular-nums">{submittedRef}</strong>. Our
                    media desk will follow up with you promptly.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="rounded-md bg-[#231F20] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#8B1E3F] transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello Sparkfest Press Desk! Following up on media inquiry ${submittedRef}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#D8CFC6] px-5 py-2.5 text-sm font-medium text-[#231F20] hover:bg-[#F2EFEA] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-[#8B1E3F]" />
                      WhatsApp Press Line
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleMediaSubmit}
                  noValidate
                  className="rounded-xl border border-[#E4DDD6] bg-white p-6 sm:p-8 space-y-5"
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#231F20]">
                      Send a Press or Media Contract Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-[#5C5458]">
                      Journalists, bloggers, sponsors, and media agencies can contact us directly below.
                    </p>
                  </div>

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
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-[#231F20]">
                        Publication / Organization
                      </span>
                      <input
                        type="text"
                        value={outlet}
                        onChange={(e) => setOutlet(e.target.value)}
                        placeholder="Media outlet or company"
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
                        placeholder="you@publication.com"
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-[#231F20]">Inquiry Type</span>
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none"
                      >
                        <option>Press & Media Interview</option>
                        <option>Media Contract / Sponsorship</option>
                        <option>Brand Assets & Photo Request</option>
                        <option>Event Coverage Accreditation</option>
                        <option>General PR Inquiry</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium text-[#231F20]">Inquiry Details *</span>
                    <textarea
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your deadline, story angle, contract scope, or coverage request..."
                      className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:bg-white focus:outline-none resize-y"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#8B1E3F] px-6 py-3 text-sm font-medium text-white hover:bg-[#6E1631] transition-colors"
                  >
                    Submit Media Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#1C151D] text-white/60 py-10">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="font-display text-base font-medium text-white hover:text-[#F5EBD6] transition-colors"
          >
            Sparkfest
          </button>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onNavigateHome('about')}
              className="hover:text-white transition-colors"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('catering')}
              className="hover:text-white transition-colors"
            >
              Catering
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('cakes')}
              className="hover:text-white transition-colors"
            >
              Cakes
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('decor')}
              className="hover:text-white transition-colors"
            >
              Decor
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('packages')}
              className="hover:text-white transition-colors"
            >
              Packages
            </button>
          </div>
          <p>© {new Date().getFullYear()} Sparkfest</p>
        </div>
      </footer>
    </div>
  );
}
