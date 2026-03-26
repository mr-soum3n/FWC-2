import { Plus, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group relative glass rounded-2xl overflow-hidden flex flex-col h-full"
    >
      {/* Badge */}
      {product.badge && (
        <div className={`absolute top-3 left-3 z-10 px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${
          product.badge === 'HOT' ? 'bg-accent text-white' : 
          product.badge === 'NEW' ? 'bg-primary text-black' : 'bg-yellow-500 text-black'
        }`}>
          {product.badge}
        </div>
      )}

      {/* Image Container */}
      <div 
        className="relative aspect-square overflow-hidden cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="px-4 py-2 bg-white text-black font-bold rounded-full text-sm">
            Quick View
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-1">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
            {product.category}
          </span>
        </div>
        <h3 className="font-bold text-sm md:text-base mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-black">₹{product.price}</span>
          <button 
            onClick={() => onAddToCart(product)}
            className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-black transition-all"
            aria-label="Add to cart"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
