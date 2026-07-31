import React from 'react';
import { STORE_STORY, TESTIMONIALS } from '../data/storeData';
import { Heart, Award, Users, Star, Quote } from 'lucide-react';

export const AboutStore: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#FDFBF7] border-b border-[#E7E0D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Story Copy + Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Story Text */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 bg-[#F5F2EA] text-[#1C1917] text-xs font-bold px-3.5 py-1.5 rounded-full border border-[#E7E0D2]">
              <Heart className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" />
              <span>Rooted in Lagos Island Community Since 2014</span>
            </div>

            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#1C1917] leading-tight">
              {STORE_STORY.title}
            </h2>

            <p className="text-[#1C1917] font-semibold text-base sm:text-lg border-l-4 border-[#D97706] bg-[#F5F2EA] px-4 py-2 rounded-r-xl">
              "{STORE_STORY.subtitle}"
            </p>

            <div className="space-y-4 text-[#78716C] text-sm sm:text-base leading-relaxed">
              {STORE_STORY.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Core Values Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E7E0D2]">
              <div className="flex items-start gap-2.5">
                <div className="p-2 bg-[#F5F2EA] rounded-lg text-[#D97706] border border-[#E7E0D2] shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-[#1C1917]">Honest Quality</h4>
                  <p className="text-[11px] text-[#78716C]">Only durable fabrics and paper</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-2 bg-[#F5F2EA] rounded-lg text-[#D97706] border border-[#E7E0D2] shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-[#1C1917]">Neighbors First</h4>
                  <p className="text-[11px] text-[#78716C]">Warm personalized service</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-2 bg-[#F5F2EA] rounded-lg text-[#D97706] border border-[#E7E0D2] shrink-0">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-[#1C1917]">Fair Pricing</h4>
                  <p className="text-[11px] text-[#78716C]">No unexpected high markups</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Visual Image & Stats Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Storefront / Family Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-[#F5F2EA]">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800"
                alt="Bi-Idhnillah Stores neighborhood storefront"
                className="w-full h-80 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-xs font-bold text-[#F59E0B] uppercase tracking-widest block mb-1">
                    Store Philosophy
                  </span>
                  <p className="text-sm font-serif italic text-[#E7E0D2]">
                    "Every customer who walks through our doors is treated like family."
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Counter Grid */}
            <div className="grid grid-cols-2 gap-4">
              {STORE_STORY.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-2xl border border-[#E7E0D2] shadow-xs text-center"
                >
                  <span className="font-serif font-extrabold text-2xl sm:text-3xl text-[#1C1917] block">
                    {stat.value}
                  </span>
                  <span className="text-xs font-semibold text-[#78716C] mt-1 block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Customer Testimonials Subsection */}
        <div className="mt-16 pt-12 border-t border-[#E7E0D2]">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="font-serif font-bold text-2xl text-[#1C1917]">
              Loved by Our Local Community
            </h3>
            <p className="text-[#78716C] text-sm mt-1">
              Read what our regular shoppers say about shopping at Bi-Idhnillah Stores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((test) => (
              <div
                key={test.id}
                className="bg-white p-6 rounded-2xl border border-[#E7E0D2] shadow-xs flex flex-col justify-between space-y-4 hover:border-[#D97706]/50 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-[#F59E0B]">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#F59E0B]" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#E7E0D2]" />
                  </div>
                  <p className="text-[#44403C] text-sm italic leading-relaxed">
                    "{test.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E7E0D2] flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-[#1C1917]">{test.name}</h4>
                    <span className="text-[#78716C]">{test.role}</span>
                  </div>
                  <span className="text-[#A8A29E]">{test.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
