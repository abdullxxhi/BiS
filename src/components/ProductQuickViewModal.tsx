import React, { useState } from 'react';
import { Product } from '../types';
import { X, Star, ShoppingBag, Check, Shield, Truck, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, selectedSize?: string, selectedColor?: string) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.options?.sizes ? product.options.sizes[0] : ''
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    product.options?.colors ? product.options.colors[0] : ''
  );
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative bg-[#FDFBF7] rounded-3xl shadow-2xl border border-[#E7E0D2] max-w-3xl w-full max-h-[90vh] overflow-y-auto z-10 p-6 sm:p-8 text-[#1C1917]"
          id="product-quickview-modal"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#78716C] hover:text-[#1C1917] bg-[#F5F2EA] hover:bg-[#E7E0D2] p-2 rounded-full transition-colors z-20 border border-[#E7E0D2]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Image Preview */}
            <div className="space-y-3">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#F5F2EA] border border-[#E7E0D2]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800';
                  }}
                />
                {product.originalPrice && (
                  <span className="absolute top-3 left-3 bg-[#D97706] text-white font-bold text-xs px-2.5 py-1 rounded-md shadow-xs">
                    SAVE ₦{(product.originalPrice - product.price).toLocaleString()}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs text-[#78716C]">
                <div className="p-2 bg-[#F5F2EA] rounded-lg border border-[#E7E0D2] flex flex-col items-center justify-center">
                  <Shield className="w-4 h-4 text-[#D97706] mb-1" />
                  <span>Quality Guaranteed</span>
                </div>
                <div className="p-2 bg-[#F5F2EA] rounded-lg border border-[#E7E0D2] flex flex-col items-center justify-center">
                  <Truck className="w-4 h-4 text-[#D97706] mb-1" />
                  <span>Local Shipping</span>
                </div>
                <div className="p-2 bg-[#F5F2EA] rounded-lg border border-[#E7E0D2] flex flex-col items-center justify-center">
                  <RefreshCw className="w-4 h-4 text-[#D97706] mb-1" />
                  <span>7-Day Return</span>
                </div>
              </div>
            </div>

            {/* Product Details & Selection */}
            <div className="space-y-5">
              
              <div>
                <span className="text-xs font-bold text-[#D97706] uppercase tracking-wider bg-[#F5F2EA] px-2.5 py-1 rounded-md border border-[#E7E0D2] inline-block">
                  {product.categoryLabel}
                </span>
                <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#1C1917] mt-2">
                  {product.name}
                </h2>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-[#F59E0B]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) ? 'fill-[#F59E0B]' : 'text-[#E7E0D2]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#1C1917]">{product.rating}</span>
                  <span className="text-xs text-[#78716C]">({product.reviewCount} customer reviews)</span>
                </div>
              </div>

              {/* Price Display */}
              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
                  ₦{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-[#A8A29E] line-through">
                    ₦{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <p className="text-sm text-[#78716C] leading-relaxed">
                {product.description}
              </p>

              {/* Size Selector */}
              {product.options?.sizes && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#1C1917] block uppercase tracking-wider">
                    Select Size / Fit:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.options.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                          selectedSize === sz
                            ? 'bg-[#1C1917] text-white border-[#1C1917] shadow-xs'
                            : 'bg-white text-[#1C1917] border-[#E7E0D2] hover:border-[#D97706]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selector */}
              {product.options?.colors && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#1C1917] block uppercase tracking-wider">
                    Select Color / Pack Style:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.options.colors.map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setSelectedColor(col)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                          selectedColor === col
                            ? 'bg-[#D97706] text-white font-bold border-[#D97706] shadow-xs'
                            : 'bg-white text-[#1C1917] border-[#E7E0D2] hover:border-[#D97706]'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Features List */}
              <div className="bg-[#F5F2EA] p-3.5 rounded-xl border border-[#E7E0D2] space-y-1.5 text-xs text-[#1C1917]">
                <span className="font-bold text-[#1C1917] block mb-1">Product Highlights:</span>
                {product.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#047857] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Quantity & Add to Cart Controls */}
              <div className="pt-2 flex items-center gap-4">
                <div className="flex items-center border border-[#E7E0D2] rounded-xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-[#78716C] hover:bg-[#F5F2EA] font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-sm font-bold text-[#1C1917]">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-[#78716C] hover:bg-[#F5F2EA] font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={added}
                  className={`flex-1 flex items-center justify-center gap-2 font-bold text-sm py-3.5 px-6 rounded-xl shadow-lg transition-all ${
                    added
                      ? 'bg-[#047857] text-white shadow-emerald-700/20'
                      : 'bg-[#1C1917] hover:bg-[#292524] text-white shadow-slate-900/20'
                  }`}
                  id="modal-add-to-cart-button"
                >
                  {added ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5 text-[#F59E0B]" />
                      <span>Add to Cart • ₦{(product.price * quantity).toLocaleString()}</span>
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
