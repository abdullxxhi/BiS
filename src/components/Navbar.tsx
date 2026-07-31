import React, { useState } from 'react';
import { ShoppingBag, Search, Phone, MapPin, Menu, X, HeartHandshake, ChevronRight } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { CategorySlug } from '../types';

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onSelectCategory: (category: CategorySlug) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCategory: CategorySlug;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItemCount,
  onOpenCart,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  activeCategory
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string, category?: CategorySlug) => {
    setMobileMenuOpen(false);
    if (category !== undefined) {
      onSelectCategory(category);
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E7E0D2] shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-[#1C1917] text-[#F5F2EA] text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2 font-medium">
            <span className="bg-[#D97706] text-white font-bold px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider">
              Family Owned
            </span>
            <span>Free Local Delivery on Orders Over ₦25,000</span>
          </div>
          <div className="flex items-center gap-4 text-[#D6D3D1] text-xs">
            <a href={`tel:${STORE_INFO.phone}`} className="hover:text-amber-400 flex items-center gap-1 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{STORE_INFO.phone}</span>
            </a>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{STORE_INFO.address}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo & Name */}
          <button
            onClick={() => handleNavClick('hero', 'all')}
            className="flex items-center gap-3 text-left group focus:outline-none focus:ring-2 focus:ring-[#D97706] rounded-lg p-1"
            id="nav-brand-logo"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#78350F] to-[#1C1917] flex items-center justify-center text-white shadow-md shadow-[#1C1917]/20 group-hover:scale-105 transition-transform">
              <HeartHandshake className="w-6 h-6 text-[#F59E0B]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-bold text-xl sm:text-2xl text-[#1C1917] tracking-tight">
                  Bi-Idhnillah
                </span>
                <span className="text-xs bg-[#F5F2EA] text-[#78350F] font-bold px-1.5 py-0.5 rounded border border-[#E7E0D2]">STORES</span>
              </div>
              <p className="text-xs text-[#78716C] font-medium hidden sm:block">
                Everyday Essentials for the Whole Family
              </p>
            </div>
          </button>

          {/* Center Search Input */}
          <div className="hidden lg:flex flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search socks, underwear, pants, pens..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                handleNavClick('products');
              }}
              className="w-full bg-[#F5F2EA] hover:bg-[#FAF7F0] focus:bg-white text-[#1C1917] text-sm pl-10 pr-4 py-2.5 rounded-full border border-[#E7E0D2] focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:border-transparent transition-all"
              id="desktop-search-input"
            />
            <Search className="w-4 h-4 text-[#A8A29E] absolute left-3.5 top-3.5 pointer-events-none" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-3 text-xs text-[#A8A29E] hover:text-[#1C1917]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Right Actions: Phone + Cart Drawer Trigger */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#D97706] p-2 rounded-lg hover:bg-[#F5F2EA] transition-colors"
              title="Call store directly"
            >
              <div className="w-8 h-8 rounded-full bg-[#F5F2EA] text-[#D97706] flex items-center justify-center border border-[#E7E0D2]">
                <Phone className="w-4 h-4" />
              </div>
              <div className="text-left hidden xl:block">
                <span className="text-[10px] text-[#78716C] block uppercase font-bold">Call Us</span>
                <span className="text-xs font-semibold">{STORE_INFO.phone}</span>
              </div>
            </a>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2.5 bg-[#1C1917] hover:bg-[#292524] text-white font-semibold text-sm px-4 py-2.5 rounded-full shadow-md shadow-[#1C1917]/10 hover:shadow-[#1C1917]/25 transition-all focus:outline-none focus:ring-2 focus:ring-[#D97706]"
              id="open-cart-button"
              aria-label={`View Cart with ${cartItemCount} items`}
            >
              <ShoppingBag className="w-5 h-5 text-[#F59E0B]" />
              <span className="hidden sm:inline">My Cart</span>
              <span className="bg-[#D97706] text-white text-xs font-extrabold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                {cartItemCount}
              </span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[#1C1917] hover:text-[#D97706] p-2 rounded-lg hover:bg-[#F5F2EA] transition-colors"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Category Nav Links Bar */}
        <nav className="hidden lg:flex items-center justify-between border-t border-[#E7E0D2] py-3 text-sm font-medium text-[#44403C]">
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleNavClick('products', 'all')}
              className={`hover:text-[#D97706] transition-colors py-1 ${
                activeCategory === 'all' ? 'text-[#D97706] font-bold border-b-2 border-[#D97706]' : ''
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => handleNavClick('products', 'socks')}
              className={`hover:text-[#D97706] transition-colors py-1 ${
                activeCategory === 'socks' ? 'text-[#D97706] font-bold border-b-2 border-[#D97706]' : ''
              }`}
            >
              Socks
            </button>
            <button
              onClick={() => handleNavClick('products', 'mens-underwear')}
              className={`hover:text-[#D97706] transition-colors py-1 ${
                activeCategory === 'mens-underwear' ? 'text-[#D97706] font-bold border-b-2 border-[#D97706]' : ''
              }`}
            >
              Men's Underwear
            </button>
            <button
              onClick={() => handleNavClick('products', 'womens-underwear')}
              className={`hover:text-[#D97706] transition-colors py-1 ${
                activeCategory === 'womens-underwear' ? 'text-[#D97706] font-bold border-b-2 border-[#D97706]' : ''
              }`}
            >
              Women's Underwear
            </button>
            <button
              onClick={() => handleNavClick('products', 'pants')}
              className={`hover:text-[#D97706] transition-colors py-1 ${
                activeCategory === 'pants' ? 'text-[#D97706] font-bold border-b-2 border-[#D97706]' : ''
              }`}
            >
              Pants
            </button>
            <button
              onClick={() => handleNavClick('products', 'stationery')}
              className={`hover:text-[#D97706] transition-colors py-1 ${
                activeCategory === 'stationery' ? 'text-[#D97706] font-bold border-b-2 border-[#D97706]' : ''
              }`}
            >
              Stationery
            </button>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#78716C]">
            <button
              onClick={() => handleNavClick('why-us')}
              className="hover:text-[#D97706] transition-colors"
            >
              Why Shop With Us
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="hover:text-[#D97706] transition-colors"
            >
              Our Family Story
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="hover:text-[#D97706] transition-colors font-semibold text-[#D97706]"
            >
              Store Location & Hours
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Responsive Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E7E0D2] bg-[#FDFBF7] px-4 py-5 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="mb-4 relative">
            <input
              type="text"
              placeholder="Search store items..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                handleNavClick('products');
              }}
              className="w-full bg-[#F5F2EA] text-[#1C1917] text-sm pl-10 pr-4 py-2.5 rounded-lg border border-[#E7E0D2]"
            />
            <Search className="w-4 h-4 text-[#A8A29E] absolute left-3.5 top-3.5" />
          </div>

          <div className="space-y-1 text-sm font-medium text-[#1C1917]">
            <p className="text-xs font-bold text-[#A8A29E] uppercase tracking-wider px-3 py-1">
              Shop Categories
            </p>
            <button
              onClick={() => handleNavClick('products', 'all')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#F5F2EA] text-left"
            >
              <span>All Products</span>
              <ChevronRight className="w-4 h-4 text-[#A8A29E]" />
            </button>
            <button
              onClick={() => handleNavClick('products', 'socks')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#F5F2EA] text-left"
            >
              <span>Socks & Hosiery</span>
              <ChevronRight className="w-4 h-4 text-[#A8A29E]" />
            </button>
            <button
              onClick={() => handleNavClick('products', 'mens-underwear')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#F5F2EA] text-left"
            >
              <span>Men's Underwear</span>
              <ChevronRight className="w-4 h-4 text-[#A8A29E]" />
            </button>
            <button
              onClick={() => handleNavClick('products', 'womens-underwear')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#F5F2EA] text-left"
            >
              <span>Women's Underwear</span>
              <ChevronRight className="w-4 h-4 text-[#A8A29E]" />
            </button>
            <button
              onClick={() => handleNavClick('products', 'pants')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#F5F2EA] text-left"
            >
              <span>Pants & Trousers</span>
              <ChevronRight className="w-4 h-4 text-[#A8A29E]" />
            </button>
            <button
              onClick={() => handleNavClick('products', 'stationery')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#F5F2EA] text-left text-[#1C1917] font-semibold"
            >
              <span>Stationery & Supplies</span>
              <ChevronRight className="w-4 h-4 text-[#A8A29E]" />
            </button>

            <div className="pt-3 mt-3 border-t border-[#E7E0D2] space-y-1">
              <p className="text-xs font-bold text-[#A8A29E] uppercase tracking-wider px-3 py-1">
                Store Info
              </p>
              <button
                onClick={() => handleNavClick('why-us')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F5F2EA]"
              >
                Why Shop With Us
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F5F2EA]"
              >
                About Our Family Store
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F5F2EA] font-bold text-[#D97706]"
              >
                Location, Hours & Map
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
