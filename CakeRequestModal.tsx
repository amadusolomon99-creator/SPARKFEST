import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { CAKE_FLAVORS } from '../data/brandData';

export interface CustomCakeSpec {
  occasion: string;
  size: string;
  flavor: string;
  filling: string;
  palette: string;
  inscription: string;
  notes: string;
}

interface CakeRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAttachSpec: (spec: CustomCakeSpec) => void;
}

export function CakeRequestModal({ isOpen, onClose, onAttachSpec }: CakeRequestModalProps) {
  const [spec, setSpec] = useState<CustomCakeSpec>({
    occasion: 'Birthday Celebration',
    size: '2 Tiers (Serves 35 – 50)',
    flavor: CAKE_FLAVORS[0],
    filling: 'Vanilla Bean Buttercream',
    palette: 'Ivory, deep berry & brushed gold',
    inscription: '',
    notes: '',
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAttachSpec(spec);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C151D]/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cake-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-xl bg-[#FAF9F7] border border-[#E4DDD6] shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#E4DDD6] px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#8B1E3F]">Custom Bakery Studio</p>
            <h2 id="cake-modal-title" className="font-display text-2xl font-semibold text-[#231F20] mt-0.5">
              Design Your Custom Cake
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-2 text-[#5C5458] hover:bg-[#F2EFEA] hover:text-[#231F20] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-[#231F20]">Occasion</span>
              <select
                value={spec.occasion}
                onChange={(e) => setSpec((prev) => ({ ...prev, occasion: e.target.value }))}
                className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-white px-3 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:outline-none"
              >
                <option>Birthday Celebration</option>
                <option>Wedding Reception</option>
                <option>Traditional Engagement</option>
                <option>Anniversary</option>
                <option>Baby / Bridal Shower</option>
                <option>Corporate Launch</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#231F20]">Cake Size / Tiers</span>
              <select
                value={spec.size}
                onChange={(e) => setSpec((prev) => ({ ...prev, size: e.target.value }))}
                className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-white px-3 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:outline-none"
              >
                <option>Single Tier 8" (Serves 15 – 20)</option>
                <option>Tall Single Tier (Serves 25 – 30)</option>
                <option>2 Tiers (Serves 35 – 50)</option>
                <option>3 Tiers (Serves 80 – 110)</option>
                <option>4+ Tiers Grand Wedding (150+)</option>
                <option>Cake + Cupcake Tower Set</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-[#231F20]">Primary Sponge Flavor</span>
              <select
                value={spec.flavor}
                onChange={(e) => setSpec((prev) => ({ ...prev, flavor: e.target.value }))}
                className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-white px-3 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:outline-none"
              >
                {CAKE_FLAVORS.map((flavor) => (
                  <option key={flavor}>{flavor}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#231F20]">Preferred Finish / Filling</span>
              <select
                value={spec.filling}
                onChange={(e) => setSpec((prev) => ({ ...prev, filling: e.target.value }))}
                className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-white px-3 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:outline-none"
              >
                <option>Vanilla Bean Buttercream</option>
                <option>Whipped Chocolate Ganache</option>
                <option>Cream Cheese Frosting</option>
                <option>Smooth Rolled Fondant</option>
                <option>Swiss Meringue + Fresh Fruit</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-[#231F20]">Theme & Color Palette</span>
              <input
                type="text"
                value={spec.palette}
                onChange={(e) => setSpec((prev) => ({ ...prev, palette: e.target.value }))}
                placeholder="e.g. Blush, ivory & gold leaf"
                className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-white px-3 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#231F20]">Cake Inscription / Topper</span>
              <input
                type="text"
                value={spec.inscription}
                onChange={(e) => setSpec((prev) => ({ ...prev, inscription: e.target.value }))}
                placeholder="e.g. Happy 30th Maya"
                className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-white px-3 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#231F20]">Design Notes & Dietary Requests</span>
            <textarea
              rows={3}
              value={spec.notes}
              onChange={(e) => setSpec((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Tell us about pressed flowers, sculpted details, nut allergies, egg-free requests, or matching cupcakes..."
              className="mt-1.5 w-full rounded-md border border-[#D8CFC6] bg-white px-3 py-2.5 text-sm text-[#231F20] focus:border-[#8B1E3F] focus:outline-none resize-none"
            />
          </label>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#E4DDD6]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-4 py-2.5 text-sm font-medium text-[#5C5458] hover:bg-[#F2EFEA] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#8B1E3F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#6E1631] transition-colors"
            >
              Attach to Booking Inquiry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
