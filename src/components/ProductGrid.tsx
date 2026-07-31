import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/storeData';
import { CategorySlug, Product } from '../types';
import { Star, ShoppingBag, Eye, Check, Search, Filter, SlidersHorizontal } from 'lucide-react';

interface ProductGridProps {
  activeCategory: CategorySlug;
  onSelectCategory: (category: CategorySlug) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onAddToCart,
  onQuickView,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const categoriesList: { id: CategorySlug; label: string }[] = [
    { id: 'all', label: 'All Products' },
    { id: 'socks', label: 'Socks' },
    { id: 'mens-underwear', label: "Men's Underwear" },
    { id: 'womens-underwear', label: "Women's Underwear" },
    { id: 'pants', label: 'Pants' },
    { id: 'stationery', label: 'Stationery' },
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [activeCategory, searchQuery, sortBy]);

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedProductId(product.id);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1200);
  };

  return (
    <section id="products" className="py-16 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#D97706] uppercase tracking-widest bg-[#F5F2EA] px-3 py-1 rounded-full border border-[#E7E0D2] inline-block mb-3">
            Handpicked Daily Essentials
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#1C1917]">
            Featured Products & Catalog
          </h2>
          <p className="text-[#78716C] text-sm sm:text-base mt-2">
            Explore everyday quality socks, comfortable innerwear, flexible pants, and school stationery supplies.
          </p>
        </div>

        {/* Category Tabs & Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 border-b border-[#E7E0D2] pb-5">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#1C1917] text-white shadow-md shadow-[#1C1917]/15'
                    : 'bg-[#F5F2EA] text-[#44403C] hover:bg-[#E7E0D2] border border-[#E7E0D2]'
                }`}
                id={`filter-tab-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar & Sort Dropdown */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            
            {/* Search query display if typing */}
            <div className="relative flex-1 md:w-64">
              <input
                type="text"
                placeholder="Search catalog..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-[#F5F2EA] border border-[#E7E0D2] rounded-lg text-xs pl-8 pr-3 py-2 text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
              />
              <Search className="w-3.5 h-3.5 text-[#A8A29E] absolute left-2.5 top-2.5" />
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-1 bg-[#F5F2EA] border border-[#E7E0D2] rounded-lg px-2.5 py-1.5 text-xs text-[#44403C] shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#A8A29E]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent font-medium focus:outline-none cursor-pointer"
                id="product-sort-select"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#F5F2EA] rounded-2xl border border-dashed border-[#E7E0D2]">
            <Filter className="w-10 h-10 text-[#A8A29E] mx-auto mb-3" />
            <h3 className="font-bold text-lg text-[#1C1917]">No products found</h3>
            <p className="text-sm text-[#78716C] mt-1 max-w-md mx-auto">
              We couldn't find any items matching "{searchQuery}". Try clearing search or selecting another category.
            </p>
            <button
              onClick={() => {
                onSearchChange('');
                onSelectCategory('all');
              }}
              className="mt-4 bg-[#1C1917] text-white font-semibold text-xs px-4 py-2 rounded-lg hover:bg-[#292524]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isAdded = addedProductId === product.id;

              return (
                <div
                  key={product.id}
                  onClick={() => onQuickView(product)}
                  className="group relative flex flex-col justify-between bg-white rounded-2xl border border-[#E7E0D2] shadow-xs hover:shadow-xl hover:border-[#D97706]/80 transition-all duration-300 cursor-pointer overflow-hidden p-4"
                  id={`product-card-${product.id}`}
                >
                  <div>
                    {/* Thumbnail Image Container */}
                    <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#F5F2EA] mb-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800';
                        }}
                      />
                      
                      {/* Badges */}
                      <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
                        {product.isNew && (
                          <span className="bg-[#1C1917] text-white font-extrabold text-[10px] uppercase px-2 py-0.5 rounded shadow-xs">
                            NEW
                          </span>
                        )}
                        {product.originalPrice && (
                          <span className="bg-[#D97706] text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded shadow-xs">
                            SALE
                          </span>
                        )}
                      </div>

                      {/* Quick View Hover Button */}
                      <div className="absolute inset-0 bg-[#1C1917]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="inline-flex items-center gap-1.5 bg-[#FDFBF7]/95 text-[#1C1917] font-bold text-xs px-3.5 py-2 rounded-full shadow-lg border border-[#E7E0D2]">
                          <Eye className="w-4 h-4 text-[#D97706]" />
                          <span>Quick View</span>
                        </span>
                      </div>
                    </div>

                    {/* Category Label & Rating */}
                    <div className="flex items-center justify-between gap-2 text-xs mb-1">
                      <span className="font-semibold text-[#D97706] bg-[#F5F2EA] px-2 py-0.5 rounded border border-[#E7E0D2]">
                        {product.categoryLabel}
                      </span>
                      <div className="flex items-center gap-1 text-[#F59E0B] font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#F59E0B]" />
                        <span>{product.rating}</span>
                        <span className="text-[#A8A29E] font-normal">({product.reviewCount})</span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-serif font-bold text-base text-[#1C1917] group-hover:text-[#D97706] transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#78716C] line-clamp-2 mt-1 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Price & Add to Cart Button */}
                  <div className="mt-4 pt-3 border-t border-[#E7E0D2] flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-extrabold text-lg text-[#1C1917]">
                          ₦{product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-[#A8A29E] line-through">
                            ₦{product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-[#047857] font-bold block">
                        In Stock • Local Shipping
                      </span>
                    </div>

                    <button
                      onClick={(e) => handleQuickAdd(e, product)}
                      disabled={isAdded}
                      className={`flex items-center justify-center p-2.5 rounded-xl font-bold text-xs transition-all ${
                        isAdded
                          ? 'bg-[#047857] text-white'
                          : 'bg-[#1C1917] hover:bg-[#292524] text-white shadow-md shadow-[#1C1917]/10'
                      }`}
                      title="Add to Cart"
                      aria-label={`Add ${product.name} to cart`}
                    >
                      {isAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4 text-[#F59E0B]" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
