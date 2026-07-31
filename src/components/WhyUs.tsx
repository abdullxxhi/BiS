import React from 'react';
import { Tag, ShieldCheck, Truck, HeartHandshake, CheckCircle } from 'lucide-react';
import { WHY_SHOP_REASONS, STORE_INFO } from '../data/storeData';

export const WhyUs: React.FC = () => {
  const getReasonIcon = (iconName: string) => {
    switch (iconName) {
      case 'Tag':
        return <Tag className="w-6 h-6 text-[#F59E0B]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#F59E0B]" />;
      case 'Truck':
        return <Truck className="w-6 h-6 text-[#F59E0B]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-[#F59E0B]" />;
      default:
        return <CheckCircle className="w-6 h-6 text-[#F59E0B]" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-gradient-to-b from-[#1C1917] to-[#292524] text-white relative overflow-hidden">
      {/* Decorative subtle ambient pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-[#F59E0B] uppercase tracking-widest bg-[#1C1917] border border-[#44403C] px-3 py-1 rounded-full">
            Our Neighborhood Promise
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            Why Shop With Bi-Idhnillah Stores?
          </h2>
          <p className="text-[#D6D3D1] text-sm sm:text-base leading-relaxed">
            We operate on honesty, quality, and warm community care. Here is what sets our family variety store apart.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_SHOP_REASONS.map((reason) => (
            <div
              key={reason.id}
              className="bg-[#292524]/90 backdrop-blur-md rounded-2xl border border-[#44403C] p-6 flex flex-col justify-between hover:border-[#F59E0B]/60 hover:shadow-xl transition-all duration-300"
              id={`why-us-card-${reason.id}`}
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1C1917] border border-[#44403C] flex items-center justify-center mb-5 shadow-inner">
                  {getReasonIcon(reason.iconName)}
                </div>
                <h3 className="font-serif font-bold text-xl text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-[#D6D3D1] text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#44403C] flex items-center gap-2 text-xs text-[#F59E0B] font-semibold">
                <CheckCircle className="w-4 h-4 text-[#047857]" />
                <span>Verified Household Value</span>
              </div>
            </div>
          ))}
        </div>

        {/* Banner Guarantee */}
        <div className="mt-14 bg-gradient-to-r from-[#292524] via-[#1C1917] to-[#292524] rounded-2xl p-6 border border-[#44403C] text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="font-serif font-bold text-lg text-[#F59E0B]">
              Need bulk stationery or family apparel packs?
            </h4>
            <p className="text-xs text-[#D6D3D1]">
              We offer special discounts for schools, organizations, and large family orders. Call us directly!
            </p>
          </div>
          <a
            href={`tel:${STORE_INFO.phone}`}
            className="shrink-0 bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-md"
          >
            Call Store: {STORE_INFO.phone}
          </a>
        </div>

      </div>
    </section>
  );
};
