import React, { useState } from 'react';
import { CartItem } from '../types';
import { STORE_INFO } from '../data/storeData';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2, Truck, CreditCard, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number, size?: string, color?: string) => void;
  onRemoveItem: (productId: string, size?: string, color?: string) => void;
  onClearCart: () => void;
  onShowToast: (title: string, message: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onShowToast
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedCode, setAppliedCode] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  
  // Checkout form state
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
    paymentMethod: 'cash'
  });
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const deliveryFee = subtotal >= 25000 || items.length === 0 ? 0 : 1500;
  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'FAMILY10' || code === 'WELCOME10') {
      setDiscountPercent(10);
      setAppliedCode(code);
      onShowToast('Promo Code Applied!', '10% discount added to your family order.');
      setPromoCode('');
    } else {
      onShowToast('Invalid Code', 'Try using promo code FAMILY10 for 10% off.');
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) return;

    const generatedId = 'BIS-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(generatedId);
    setCheckoutStep('confirmed');
    onShowToast('Order Placed Successfully!', `Order ${generatedId} recorded. We will contact you shortly.`);
  };

  const resetAll = () => {
    onClearCart();
    setCheckoutStep('cart');
    setCustomerInfo({ name: '', phone: '', address: '', notes: '', paymentMethod: 'cash' });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        
        {/* Dark Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
        />

        {/* Slide-over Container */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md bg-[#FDFBF7] h-full shadow-2xl border-l border-[#E7E0D2] flex flex-col z-10 text-[#1C1917]"
          id="cart-drawer"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 bg-[#1C1917] text-white flex items-center justify-between border-b border-[#292524]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#F59E0B]" />
              <h2 className="font-serif font-bold text-lg text-white">
                {checkoutStep === 'cart' && 'Your Shopping Basket'}
                {checkoutStep === 'checkout' && 'Local Checkout'}
                {checkoutStep === 'confirmed' && 'Order Confirmed!'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-[#E7E0D2] hover:text-white p-1 rounded-lg hover:bg-[#292524] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress bar for free local shipping */}
          {checkoutStep === 'cart' && (
            <div className="bg-[#F5F2EA] px-4 py-2.5 border-b border-[#E7E0D2] text-xs">
              <div className="flex items-center justify-between font-bold text-[#1C1917] mb-1">
                <span>Free Local Delivery Progress</span>
                <span className="text-[#D97706]">{subtotal >= 25000 ? 'Unlocked!' : `₦${(25000 - subtotal).toLocaleString()} away`}</span>
              </div>
              <div className="w-full bg-[#E7E0D2] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#D97706] h-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (subtotal / 25000) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            
            {/* STEP 1: CART ITEMS */}
            {checkoutStep === 'cart' && (
              <>
                {items.length === 0 ? (
                  <div className="text-center py-16 space-y-3">
                    <div className="w-16 h-16 rounded-full bg-[#F5F2EA] flex items-center justify-center mx-auto text-[#78716C] border border-[#E7E0D2]">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-[#1C1917] text-base">Your cart is currently empty</h3>
                    <p className="text-xs text-[#78716C] max-w-xs mx-auto">
                      Explore our quality socks, underwear, pants, and stationery essential items to get started.
                    </p>
                    <button
                      onClick={onClose}
                      className="bg-[#1C1917] text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-[#292524] transition-colors"
                    >
                      Browse Store Catalog
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {items.map((item, idx) => (
                      <div
                        key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                        className="flex items-center gap-3 p-3 bg-[#F5F2EA] rounded-xl border border-[#E7E0D2]"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg bg-white border border-[#E7E0D2] shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-xs text-[#1C1917] truncate">
                            {item.product.name}
                          </h4>
                          {(item.selectedSize || item.selectedColor) && (
                            <p className="text-[11px] text-[#78716C]">
                              {item.selectedSize && `Size: ${item.selectedSize} `}
                              {item.selectedColor && `• ${item.selectedColor}`}
                            </p>
                          )}
                          <span className="font-bold text-xs text-[#D97706] block mt-0.5">
                            ₦{item.product.price.toLocaleString()} each
                          </span>
                        </div>

                        {/* Quantity controls */}
                        <div className="flex items-center gap-1.5 border border-[#E7E0D2] rounded-lg bg-white p-1">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, -1, item.selectedSize, item.selectedColor)
                            }
                            className="text-[#78716C] hover:text-[#1C1917] px-1 font-bold text-xs"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold px-1 text-[#1C1917]">{item.quantity}</span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, 1, item.selectedSize, item.selectedColor)
                            }
                            className="text-[#78716C] hover:text-[#1C1917] px-1 font-bold text-xs"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedSize, item.selectedColor)}
                          className="text-[#A8A29E] hover:text-rose-600 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* STEP 2: CHECKOUT FORM */}
            {checkoutStep === 'checkout' && (
              <form onSubmit={handleCompleteOrder} className="space-y-4" id="checkout-form">
                
                <div className="bg-[#F5F2EA] p-3 rounded-xl border border-[#E7E0D2] text-xs text-[#1C1917] font-medium">
                  <strong>Local Delivery / Store Pickup:</strong> Enter your contact details below to finalize your order.
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1C1917] block mb-1">Full Name:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rashid Al-Mansoor"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    className="w-full bg-white border border-[#E7E0D2] rounded-xl px-3 py-2 text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    id="checkout-name-input"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1C1917] block mb-1">Phone Number for Delivery:</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +234 705 703 9001"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    className="w-full bg-white border border-[#E7E0D2] rounded-xl px-3 py-2 text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    id="checkout-phone-input"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1C1917] block mb-1">Delivery Address or Store Pickup:</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Street address or specify 'Store Counter Pickup'"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    className="w-full bg-white border border-[#E7E0D2] rounded-xl px-3 py-2 text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    id="checkout-address-input"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1C1917] block mb-1">Payment Method:</label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setCustomerInfo({ ...customerInfo, paymentMethod: 'cash' })}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2 ${
                        customerInfo.paymentMethod === 'cash'
                          ? 'bg-[#1C1917] text-white font-bold border-[#1C1917]'
                          : 'bg-white border-[#E7E0D2] text-[#1C1917]'
                      }`}
                    >
                      <Truck className="w-4 h-4 text-[#F59E0B]" />
                      <span>Cash on Delivery</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCustomerInfo({ ...customerInfo, paymentMethod: 'card' })}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2 ${
                        customerInfo.paymentMethod === 'card'
                          ? 'bg-[#1C1917] text-white font-bold border-[#1C1917]'
                          : 'bg-white border-[#E7E0D2] text-[#1C1917]'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 text-[#F59E0B]" />
                      <span>Debit / Credit Card</span>
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-sm py-3 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
                    id="place-order-button"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Confirm & Place Order (₦{finalTotal.toLocaleString()})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="w-full text-center text-xs text-[#78716C] hover:underline mt-2"
                  >
                    Back to Basket
                  </button>
                </div>

              </form>
            )}

            {/* STEP 3: ORDER CONFIRMED */}
            {checkoutStep === 'confirmed' && (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1C1917]">
                  JazakAllah Khair! Order Placed!
                </h3>
                <p className="text-xs text-[#78716C] max-w-xs mx-auto">
                  Thank you, <strong>{customerInfo.name}</strong>! Your order reference is{' '}
                  <span className="font-mono font-bold text-[#D97706]">{orderNumber}</span>.
                </p>

                <div className="bg-[#F5F2EA] p-4 rounded-xl border border-[#E7E0D2] text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Status:</span>
                    <span className="font-bold text-[#047857]">Preparing for Delivery</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Est. Delivery Window:</span>
                    <span className="font-bold text-[#1C1917]">Today within 2–4 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Total Paid/Due:</span>
                    <span className="font-bold text-[#1C1917]">₦{finalTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Store Contact:</span>
                    <span className="font-semibold text-[#D97706]">{STORE_INFO.phone}</span>
                  </div>
                </div>

                <button
                  onClick={resetAll}
                  className="w-full bg-[#1C1917] text-white font-bold text-xs py-3 rounded-xl hover:bg-[#292524] transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}

          </div>

          {/* Cart Footer Summary */}
          {checkoutStep === 'cart' && items.length > 0 && (
            <div className="p-4 sm:p-5 bg-[#F5F2EA] border-t border-[#E7E0D2] space-y-3">
              
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Promo code (e.g. FAMILY10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-white border border-[#E7E0D2] rounded-lg text-xs pl-8 pr-3 py-2 uppercase text-[#1C1917] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                  />
                  <Tag className="w-3.5 h-3.5 text-[#A8A29E] absolute left-2.5 top-2.5" />
                </div>
                <button
                  type="submit"
                  className="bg-[#1C1917] hover:bg-[#292524] text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors"
                >
                  Apply
                </button>
              </form>

              {appliedCode && (
                <div className="text-[11px] font-bold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-1 rounded flex justify-between">
                  <span>Code '{appliedCode}' active!</span>
                  <span>-10% Off</span>
                </div>
              )}

              {/* Pricing Breakdown */}
              <div className="space-y-1.5 text-xs text-[#78716C]">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-[#1C1917]">₦{subtotal.toLocaleString()}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-[#047857] font-semibold">
                    <span>Discount (10%):</span>
                    <span>-₦{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Local Delivery Fee:</span>
                  <span>{deliveryFee === 0 ? <strong className="text-[#047857]">FREE</strong> : `₦${deliveryFee.toLocaleString()}`}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-[#1C1917] pt-2 border-t border-[#E7E0D2]">
                  <span>Total Due:</span>
                  <span className="text-[#D97706]">₦{finalTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => setCheckoutStep('checkout')}
                className="w-full bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-sm py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                id="proceed-to-checkout-button"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
