import { X, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onSuccess: () => void;
}

export default function CheckoutModal({ isOpen, onClose, items, onSuccess }: CheckoutModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsDone(true);
    
    setTimeout(() => {
      onSuccess();
      onClose();
      setIsDone(false);
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90"
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg glass rounded-3xl overflow-hidden"
          >
            {isDone ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-black mb-4">ORDER RECEIVED!</h2>
                <p className="text-white/60 mb-8">
                  We've received your order. Our team will contact you shortly on WhatsApp/Call for confirmation.
                </p>
                <button 
                  onClick={onClose}
                  className="px-8 py-3 bg-primary text-black font-bold rounded-full"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <h2 className="text-xl font-black">COMPLETE YOUR ORDER</h2>
                  <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Full Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary" placeholder="John Doe" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Phone Number</label>
                      <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary" placeholder="9876543210" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Full Address</label>
                    <textarea required rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary" placeholder="Street, City, Pincode, State"></textarea>
                  </div>

                  <div className="p-4 bg-white/5 rounded-2xl">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Order Summary</h3>
                    <div className="max-h-32 overflow-y-auto space-y-2 mb-3 pr-2">
                      {items.map(item => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-white/60">{item.name} x {item.quantity}</span>
                          <span className="font-bold">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-white/10">
                      <span className="font-bold">Total Amount</span>
                      <span className="text-xl font-black text-primary">₹{total}</span>
                    </div>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="w-full py-4 bg-primary text-black font-black rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50"
                  >
                    {isSubmitting ? 'PROCESSING...' : (
                      <>CONFIRM ORDER <Send size={20} /></>
                    )}
                  </button>
                  
                  <p className="text-[10px] text-center text-white/40 uppercase tracking-widest">
                    By clicking confirm, you agree to our terms of service
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
