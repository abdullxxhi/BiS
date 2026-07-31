import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck, Heart, Truck, Star } from 'lucide-react';
import { CategorySlug } from '../types';

interface HeroProps {
  onSelectCategory: (category: CategorySlug) => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectCategory, onExploreClick }) => {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#1C1917] text-white py-16 lg:py-24">
      {/* Background Hero Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/store_hero_banner_1785446235627.jpg"
          alt="Bi-Idhnillah Stores everyday essentials display"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917] via-[#292524]/90 to-[#1C1917]/75" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Friendly Welcome Pill */}
            <div className="inline-flex items-center gap-2 bg-[#292524]/90 backdrop-blur-md text-[#F5F2EA] border border-[#78716C]/40 text-xs font-semibold px-4 py-1.5 rounded-full shadow-inner">
              <Heart className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
              <span>Welcome to Bi-Idhnillah Stores • Family-Owned & Trusted</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-extrabold tracking-tight text-white leading-tight">
              Quality Everyday Essentials <br className="hidden sm:inline" />
              <span className="text-[#F59E0B]">
                for the Whole Family
              </span>
            </h1>

            {/* Friendly Description */}
            <p className="text-base sm:text-lg text-[#E7E0D2] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              From cozy combed-cotton socks and breathable underwear to durable pants and school stationery supplies — we bring honest prices, comfortable fabrics, and warm community care right to your home.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => {
                  onSelectCategory('all');
                  onExploreClick();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-base px-7 py-3.5 rounded-full shadow-lg shadow-[#D97706]/20 hover:scale-102 transition-all focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                id="hero-shop-now-button"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                <span>Shop Everyday Essentials</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={() => {
                  const categoriesElem = document.getElementById('categories');
                  if (categoriesElem) categoriesElem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#292524]/80 hover:bg-[#44403C] text-white font-medium text-base px-6 py-3.5 rounded-full border border-[#78716C]/60 hover:border-[#78716C] transition-all"
                id="hero-browse-categories-button"
              >
                <span>Browse 5 Categories</span>
              </button>
            </div>

            {/* Quick Community Stats Badge */}
            <div className="pt-6 border-t border-[#292524] flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#D6D3D1]">
              <div className="flex items-center gap-2">
                <div className="flex text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#F59E0B]" />
                  ))}
                </div>
                <span className="font-semibold text-white">4.9/5 Rating</span>
                <span className="text-[#A8A29E]">(850+ Family Reviews)</span>
              </div>
              <div className="h-4 w-px bg-[#44403C] hidden sm:block" />
              <div className="flex items-center gap-2 text-[#D6D3D1]">
                <Truck className="w-4 h-4 text-[#F59E0B]" />
                <span>Same-Day Local Delivery Available</span>
              </div>
            </div>

          </div>

          {/* Right Featured Category Showcase Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 sm:gap-4 relative">
            
            {/* Socks Quick Card */}
            <button
              onClick={() => {
                onSelectCategory('socks');
                onExploreClick();
              }}
              className="group relative h-40 sm:h-48 rounded-2xl overflow-hidden border border-[#44403C] bg-[#292524] p-4 text-left shadow-lg hover:border-[#F59E0B] transition-all"
            >
              <img
                src="https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&q=80&w=500"
                alt="Socks category"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/40 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] bg-[#1C1917]/90 px-2 py-0.5 rounded w-max mb-1 border border-[#44403C]">
                  24+ Styles
                </span>
                <h3 className="font-serif font-bold text-lg text-white">Socks & Hosiery</h3>
                <p className="text-xs text-[#D6D3D1]">Cotton, wool, athletic & dress</p>
              </div>
            </button>

            {/* Pants Quick Card */}
            <button
              onClick={() => {
                onSelectCategory('pants');
                onExploreClick();
              }}
              className="group relative h-40 sm:h-48 rounded-2xl overflow-hidden border border-[#44403C] bg-[#292524] p-4 text-left shadow-lg hover:border-[#F59E0B] transition-all"
            >
              <img
                src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=500"
                alt="Pants category"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/40 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] bg-[#1C1917]/90 px-2 py-0.5 rounded w-max mb-1 border border-[#44403C]">
                  Flex & Denim
                </span>
                <h3 className="font-serif font-bold text-lg text-white">Pants & Trousers</h3>
                <p className="text-xs text-[#D6D3D1]">Chinos, jeans & joggers</p>
              </div>
            </button>

            {/* Underwear Card */}
            <button
              onClick={() => {
                onSelectCategory('mens-underwear');
                onExploreClick();
              }}
              className="group relative h-40 sm:h-48 rounded-2xl overflow-hidden border border-[#44403C] bg-[#292524] p-4 text-left shadow-lg hover:border-[#F59E0B] transition-all"
            >
              <img
                src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=500"
                alt="Underwear category"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/40 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] bg-[#1C1917]/90 px-2 py-0.5 rounded w-max mb-1 border border-[#44403C]">
                  100% Combed Cotton
                </span>
                <h3 className="font-serif font-bold text-lg text-white">Underwear</h3>
                <p className="text-xs text-[#D6D3D1]">Men & Women seamless comfort</p>
              </div>
            </button>

            {/* Stationery Card */}
            <button
              onClick={() => {
                onSelectCategory('stationery');
                onExploreClick();
              }}
              className="group relative h-40 sm:h-48 rounded-2xl overflow-hidden border border-[#44403C] bg-[#292524] p-4 text-left shadow-lg hover:border-[#F59E0B] transition-all"
            >
              <img
                src="https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=500"
                alt="Stationery category"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/40 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] bg-[#1C1917]/90 px-2 py-0.5 rounded w-max mb-1 border border-[#44403C]">
                  School & Desk
                </span>
                <h3 className="font-serif font-bold text-lg text-white">Stationery</h3>
                <p className="text-xs text-[#D6D3D1]">Pens, journals & supplies</p>
              </div>
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};
