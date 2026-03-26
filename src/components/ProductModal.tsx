import { X, ShoppingCart, Shield, Droplets, Zap, ArrowLeft, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { useState } from 'react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90"
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-5xl glass rounded-[2rem] overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black rounded-full transition-colors"
            >
              <X size={24} />
            </button>

            {/* Image Section */}
            <div className="w-full md:w-1/2 h-64 md:h-auto bg-black/20">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Content Section */}
            <div className="w-full md:w-1/2 p-6 md:p-12 overflow-y-auto">
              <div className="mb-2">
                <span className="text-xs font-black text-primary uppercase tracking-[0.2em]">
                  {product.category} Collection
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
                {product.name}
              </h2>
              <div className="text-3xl font-black text-white mb-6">
                ₹{product.price}
              </div>
              
              <p className="text-white/60 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-10">
                <div className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 text-center">
                  <Shield size={20} className="text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Durable</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 text-center">
                  <Droplets size={20} className="text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Waterproof</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 text-center">
                  <Zap size={20} className="text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">UV Proof</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center justify-between border border-white/10 rounded-xl p-2 min-w-[120px]">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-white/5 rounded-lg"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="font-bold text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-white/5 rounded-lg"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <button 
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                  className="flex-grow py-4 bg-primary text-black font-black rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                >
                  ADD TO CART <ShoppingCart size={20} />
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-white/5">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
                  SKU: FWC-{product.id.padStart(4, '0')} | Category: {product.category}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
