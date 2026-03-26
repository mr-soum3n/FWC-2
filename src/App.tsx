import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustElements from './components/TrustElements';
import CategorySection from './components/CategorySection';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import ProductModal from './components/ProductModal';
import Footer from './components/Footer';
import productsData from './data/products.json';
import { Product, CartItem } from './types';

const products = productsData as Product[];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = activeCategory ? p.category === activeCategory : true;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckoutSuccess = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-black">
      <Navbar 
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onSearch={setSearchQuery}
      />

      <main>
        <Hero />
        <TrustElements />
        
        <CategorySection 
          selectedCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Products Section */}
        <section id="products" className="py-20 bg-white/[0.01]">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-2">
                  {activeCategory ? `${activeCategory.toUpperCase()} STICKERS` : 'BEST SELLERS'}
                </h2>
                <p className="text-white/50">Quality you can feel, style you can see.</p>
              </div>
              <div className="hidden md:block text-xs font-bold text-white/30 uppercase tracking-[0.2em]">
                Showing {filteredProducts.length} Products
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <ProductCard 
                      key={product.id}
                      product={product}
                      onAddToCart={(p) => handleAddToCart(p, 1)}
                      onViewDetails={setSelectedProduct}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="py-20 text-center glass rounded-3xl">
                <p className="text-xl font-bold text-white/40">No stickers found matching your search.</p>
                <button 
                  onClick={() => {setSearchQuery(''); setActiveCategory(null);}}
                  className="mt-4 text-primary font-bold uppercase tracking-widest"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Offer Banner */}
        <section className="py-10">
          <div className="container mx-auto px-4">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-primary to-blue-600 p-8 md:p-16 text-black">
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/20 rounded-full blur-[100px]" />
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-none">
                  GET 1 FREE STICKER ON ORDERS ABOVE ₹499
                </h2>
                <p className="text-lg font-bold mb-8 opacity-80 uppercase tracking-wider">
                  Limited time offer. Discount applied at checkout.
                </p>
                <a 
                  href="#products" 
                  className="inline-block px-10 py-4 bg-black text-white font-black rounded-full hover:scale-105 transition-transform"
                >
                  SHOP THE DROP
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials (Social Proof) */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black tracking-tighter mb-12 text-center">WHAT THE PACK SAYS</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass p-8 rounded-3xl space-y-4">
                  <div className="flex text-primary">
                    {[1, 2, 3, 4, 5].map(star => <span key={star}>★</span>)}
                  </div>
                  <p className="text-white/60 italic">
                    "The quality of these stickers is insane. I've had them on my bike for 6 months through rain and sun, and they still look brand new. FWC is the real deal!"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10" />
                    <div>
                      <p className="font-bold text-sm">Rider_{i}23</p>
                      <p className="text-[10px] text-white/40 uppercase font-bold">Verified Buyer</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Overlays */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        onSuccess={handleCheckoutSuccess}
      />

      <ProductModal 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Sticky Mobile Cart Button */}
      <AnimatePresence>
        {cartItems.length > 0 && !isCartOpen && !isCheckoutOpen && (
          <motion.button
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            onClick={() => setIsCartOpen(true)}
            className="lg:hidden fixed bottom-6 left-6 right-6 z-40 py-4 bg-primary text-black font-black rounded-2xl shadow-2xl flex items-center justify-center gap-3"
          >
            VIEW CART ({cartItems.length}) — ₹{cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
