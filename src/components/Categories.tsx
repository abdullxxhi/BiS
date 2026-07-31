import React from 'react';
import { CATEGORIES } from '../data/storeData';
import { CategorySlug } from '../types';
import { Footprints, User, Heart, Shirt, BookOpen, ArrowUpRight } from 'lucide-react';

interface CategoriesProps {
  activeCategory: CategorySlug;
  onSelectCategory: (category: CategorySlug) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ activeCategory, onSelectCategory }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Footprints':
        return <Footprints className="w-5 h-5 text-[#D97706]" />;
      case 'User':
        return <User className="w-5 h-5 text-[#D97706]" />;
      case 'Heart':
        return <Heart className="w-5 h-5 text-[#D97706] fill-[#F5F2EA]" />;
      case 'Shirt':
        return <Shirt className="w-5 h-5 text-[#D97706]" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-[#D97706]" />;
      default:
        return <Shirt className="w-5 h-5 text-[#D97706]" />;
    }
  };

  const handleCategoryClick = (category: CategorySlug) => {
    onSelectCategory(category);
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="py-16 bg-[#F5F2EA] border-y border-[#E7E0D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] uppercase tracking-widest mb-1">
              <span>Curated Departments</span>
            </div>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1C1917]">
              Shop by Category
            </h2>
            <p className="text-[#78716C] text-sm mt-1 max-w-xl">
              Select a category to view high-quality daily essentials for every member of your family.
            </p>
          </div>

          <button
            onClick={() => handleCategoryClick('all')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D97706] hover:text-[#B45309] transition-colors"
          >
            <span>View All Categories ({CATEGORIES.reduce((acc, c) => acc + c.itemCount, 0)}+ Items)</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`group relative flex flex-col justify-between p-5 rounded-2xl transition-all duration-300 text-left bg-white border ${
                  isSelected
                    ? 'border-[#D97706] ring-2 ring-[#D97706]/20 shadow-xl -translate-y-1'
                    : 'border-[#E7E0D2] hover:border-[#D97706]/70 hover:shadow-lg hover:-translate-y-1'
                }`}
                id={`category-card-${cat.id}`}
              >
                {/* Category Thumbnail Image */}
                <div className="relative w-full h-36 rounded-xl overflow-hidden mb-4 bg-[#F5F2EA]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800';
                    }}
                  />
                  <div className="absolute top-2 right-2 bg-[#FDFBF7]/95 backdrop-blur-xs text-[#1C1917] text-[11px] font-extrabold px-2 py-0.5 rounded-md border border-[#E7E0D2] shadow-xs">
                    {cat.itemCount} items
                  </div>
                </div>

                {/* Category Icon & Name */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="p-1.5 rounded-lg bg-[#F5F2EA] group-hover:bg-[#FAF7F0] transition-colors">
                      {getIcon(cat.iconName)}
                    </div>
                    <h3 className="font-serif font-bold text-base text-[#1C1917] group-hover:text-[#D97706] transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                  <p className="text-xs text-[#78716C] line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Bottom CTA Arrow */}
                <div className="mt-4 pt-3 border-t border-[#E7E0D2] flex items-center justify-between text-xs font-semibold text-[#D97706] group-hover:text-[#B45309]">
                  <span>Explore Items</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
