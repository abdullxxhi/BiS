import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { ProductGrid } from './components/ProductGrid';
import { WhyUs } from './components/WhyUs';
import { AboutStore } from './components/AboutStore';
import { ContactLocation } from './components/ContactLocation';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { NotificationToast, ToastMessage } from './components/NotificationToast';
import { ChatWidget } from './components/ChatWidget';
import { CategorySlug, CartItem, Product } from './types';
import { PRODUCTS } from './data/storeData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Cart state initialized from localStorage if available
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('bi_idhnillah_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bi_idhnillah_cart', JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  const addToast = (title: string, message?: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    const newToast: ToastMessage = { id, title, message, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddToCart = (
    product: Product,
    quantity: number = 1,
    selectedSize?: string,
    selectedColor?: string
  ) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedSize, selectedColor }];
      }
    });

    addToast(
      'Added to Cart!',
      `${product.name} (${quantity}x) added to your basket.`,
      'success'
    );
  };

  const handleUpdateCartQuantity = (
    productId: string,
    delta: number,
    selectedSize?: string,
    selectedColor?: string
  ) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (
            item.product.id === productId &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
          ) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveCartItem = (
    productId: string,
    selectedSize?: string,
    selectedColor?: string
  ) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
          )
      )
    );
    addToast('Item Removed', 'The item was removed from your basket.', 'info');
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartTotalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-sky-200 selection:text-sky-950">
      
      {/* Toast Notifications */}
      <NotificationToast toasts={toasts} onDismiss={handleDismissToast} />

      {/* Navigation Bar */}
      <Navbar
        cartItemCount={cartTotalItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
      />

      <main>
        {/* Welcome Hero Section */}
        <Hero
          onSelectCategory={setActiveCategory}
          onExploreClick={() => {
            const elem = document.getElementById('products');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Shop by Category Cards Grid */}
        <Categories
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Featured Products Catalog & Filter Section */}
        <ProductGrid
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          onQuickView={setQuickViewProduct}
        />

        {/* Why Shop With Us Section */}
        <WhyUs />

        {/* About the Family Store Section */}
        <AboutStore />

        {/* Store Location, Map & Contact Form */}
        <ContactLocation onShowToast={addToast} />
      </main>

      {/* Store Footer */}
      <Footer
        onSelectCategory={setActiveCategory}
        onShowToast={addToast}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onShowToast={addToast}
      />

      {/* Product Quick View Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Interactive Store Assistant Chatbot */}
      <ChatWidget
        onSelectCategory={setActiveCategory}
        isCartOpen={isCartOpen}
      />

    </div>
  );
}
