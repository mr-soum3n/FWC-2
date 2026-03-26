import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemove, onCheckout }: CartDrawerProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeDeliveryThreshold = 399;
  const progress = Math.min((total / freeDeliveryThreshold) * 100, 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-[100]"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-background z-[110] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-xl font-black tracking-tight">YOUR CART ({items.length})</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full">
                <X size={24} />
              </button>
            </div>

            {/* Free Delivery Progress */}
            <div className="px-6 py-4 bg-primary/5 border-b border-white/5">
              <p className="text-xs font-bold mb-2 uppercase tracking-wider">
                {total >= freeDeliveryThreshold 
                  ? "🎉 You've unlocked FREE delivery!" 
                  : `Spend ₹${freeDeliveryThreshold - total} more for FREE delivery`}
              </p>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-primary"
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                    <ShoppingCart size={40} />
                  </div>
                  <p className="font-bold">Your cart is empty</p>
                  <button 
                    onClick={onClose}
                    className="mt-4 text-primary text-sm font-bold uppercase tracking-widest"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-sm line-clamp-1">{item.name}</h3>
                        <button onClick={() => onRemove(item.id)} className="text-white/40 hover:text-accent">
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-primary font-black mb-3">₹{item.price}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-white/10 rounded-lg overflow-hidden">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1.5 hover:bg-white/5"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1.5 hover:bg-white/5"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/5 glass">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-white/60 font-medium">Subtotal</span>
                  <span className="text-2xl font-black">₹{total}</span>
                </div>
                <button 
                  onClick={onCheckout}
                  className="w-full py-4 bg-primary text-black font-black rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                >
                  CHECKOUT NOW <ArrowRight size={20} />
                </button>
                <p className="text-[10px] text-center text-white/40 mt-4 uppercase tracking-widest">
                  Taxes and shipping calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ShoppingCart({ size, className }: { size: number, className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>;
}
