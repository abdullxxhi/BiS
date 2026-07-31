import React, { useState } from 'react';
import { STORE_INFO } from '../data/storeData';
import { CategorySlug } from '../types';
import { HeartHandshake, Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (category: CategorySlug) => void;
  onShowToast: (title: string, message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onShowToast }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribed(true);
    onShowToast('Subscribed to Store Newsletter!', 'You will receive seasonal discounts and new stock alerts.');
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const handleNavClick = (sectionId: string, category?: CategorySlug) => {
    if (category !== undefined) {
      onSelectCategory(category);
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1C1917] text-[#E7E0D2] pt-16 pb-12 border-t border-[#292524]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid: Newsletter + Main Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#292524]">
          
          {/* Brand & Store Intro (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#292524] border border-[#44403C] flex items-center justify-center text-white shadow-md">
                <HeartHandshake className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div>
                <span className="font-serif font-bold text-xl text-white tracking-tight block">
                  Bi-Idhnillah Stores
                </span>
                <span className="text-[11px] text-[#F59E0B] font-semibold block">
                  Everyday Essentials Variety Store
                </span>
              </div>
            </div>

            <p className="text-xs text-[#D6D3D1] leading-relaxed">
              Family-owned neighborhood store providing durable cotton socks, comfortable men's and women's underwear, stretch denim & chino pants, and school stationery supplies.
            </p>

            <div className="space-y-2 text-xs text-[#E7E0D2] pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>{STORE_INFO.address}, {STORE_INFO.cityStateZip}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <a href={`tel:${STORE_INFO.phone}`} className="hover:text-white transition-colors font-semibold">
                  {STORE_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <a href={`mailto:${STORE_INFO.email}`} className="hover:text-white transition-colors">
                  {STORE_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Category Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif font-bold text-sm text-[#F59E0B] uppercase tracking-wider">
              Shop Departments
            </h4>
            <ul className="space-y-2 text-[#D6D3D1]">
              <li>
                <button onClick={() => handleNavClick('products', 'socks')} className="hover:text-white transition-colors">
                  Socks & Hosiery (Cushioned, Wool, Ankle)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products', 'mens-underwear')} className="hover:text-white transition-colors">
                  Men's Underwear (Boxers, Trunks, Briefs)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products', 'womens-underwear')} className="hover:text-white transition-colors">
                  Women's Underwear (Seamless, Cotton)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products', 'pants')} className="hover:text-white transition-colors">
                  Pants & Trousers (Chinos, Jeans, Joggers)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products', 'stationery')} className="hover:text-white transition-colors">
                  Stationery & Supplies (Pens, Journals, Notes)
                </button>
              </li>
            </ul>
          </div>

          {/* Store Hours & Values (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <h4 className="font-serif font-bold text-sm text-[#F59E0B] uppercase tracking-wider">
              Store Hours
            </h4>
            <div className="space-y-1.5 text-[#D6D3D1]">
              <p><strong className="text-white">Mon–Fri:</strong> 8:30 AM – 7:30 PM</p>
              <p><strong className="text-white">Saturday:</strong> 9:00 AM – 8:00 PM</p>
              <p><strong className="text-white">Sunday:</strong> 10:00 AM – 5:00 PM</p>
            </div>
            <div className="pt-3 border-t border-[#292524] text-[11px] text-[#A8A29E] space-y-1">
              <p className="flex items-center gap-1 text-[#F59E0B] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% Quality Assurance</span>
              </p>
              <p>Free local delivery on orders $35+</p>
            </div>
          </div>

          {/* Newsletter Signup (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#F59E0B] uppercase tracking-wider">
              Family Savings Club
            </h4>
            <p className="text-xs text-[#D6D3D1] leading-relaxed">
              Subscribe to get seasonal discount codes, restock alerts for essential items, and family offer updates.
            </p>

            {subscribed ? (
              <div className="bg-[#047857]/20 border border-[#047857] text-[#A7F3D0] text-xs p-3 rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
                <span>Thank you! You are subscribed to store updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#292524] border border-[#44403C] text-white rounded-xl text-xs pl-3.5 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    id="footer-newsletter-email"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bg-[#D97706] hover:bg-[#F59E0B] text-white p-1.5 rounded-lg transition-colors"
                    aria-label="Subscribe to newsletter"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-[#A8A29E] block">
                  We respect your privacy. Unsubscribe at any time.
                </span>
              </form>
            )}

            {/* Social Media Badges */}
            <div className="pt-2 flex items-center gap-2 text-xs text-[#D6D3D1]">
              <span className="text-[11px]">Follow Us:</span>
              <span className="px-2 py-1 bg-[#292524] rounded border border-[#44403C] text-[#D6D3D1] hover:text-white cursor-pointer">
                Facebook
              </span>
              <span className="px-2 py-1 bg-[#292524] rounded border border-[#44403C] text-[#D6D3D1] hover:text-white cursor-pointer">
                Instagram
              </span>
              <span className="px-2 py-1 bg-[#292524] rounded border border-[#44403C] text-[#D6D3D1] hover:text-white cursor-pointer">
                WhatsApp
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Payment Icons & Accessibility */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#A8A29E] text-center md:text-left">
          
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} Bi-Idhnillah Stores. All Rights Reserved.</p>
            <p className="text-[11px]">
              Family-Owned & Community-Focused Variety Store • Serving Everyday Essentials
            </p>
          </div>

          {/* Payment Method Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-bold">
            <span className="bg-[#292524] border border-[#44403C] text-[#D6D3D1] px-2.5 py-1 rounded">
              CASH ON DELIVERY
            </span>
            <span className="bg-[#292524] border border-[#44403C] text-[#D6D3D1] px-2.5 py-1 rounded">
              VISA
            </span>
            <span className="bg-[#292524] border border-[#44403C] text-[#D6D3D1] px-2.5 py-1 rounded">
              MASTERCARD
            </span>
            <span className="bg-[#292524] border border-[#44403C] text-[#D6D3D1] px-2.5 py-1 rounded">
              APPLE PAY
            </span>
            <span className="bg-[#292524] border border-[#44403C] text-[#D6D3D1] px-2.5 py-1 rounded">
              PAYPAL
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
};
