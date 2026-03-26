import { motion } from 'motion/react';
import { Bike, User, Ghost, Type } from 'lucide-react';

const categories = [
  { name: 'Bike', icon: <Bike size={32} />, color: 'from-blue-500/20 to-primary/20' },
  { name: 'Helmet', icon: <User size={32} />, color: 'from-purple-500/20 to-accent/20' },
  { name: 'Anime', icon: <Ghost size={32} />, color: 'from-red-500/20 to-orange-500/20' },
  { name: 'Text', icon: <Type size={32} />, color: 'from-green-500/20 to-emerald-500/20' },
];

interface CategorySectionProps {
  onSelectCategory: (category: string | null) => void;
  selectedCategory: string | null;
}

export default function CategorySection({ onSelectCategory, selectedCategory }: CategorySectionProps) {
  return (
    <section id="categories" className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-2">FEATURED CATEGORIES</h2>
            <p className="text-white/50">Explore our curated collections</p>
          </div>
          <button 
            onClick={() => onSelectCategory(null)}
            className={`text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors ${!selectedCategory ? 'text-primary' : 'text-white/40'}`}
          >
            View All Products
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat) => (
            <motion.button
              key={cat.name}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectCategory(cat.name)}
              className={`relative group overflow-hidden rounded-3xl p-8 text-left transition-all ${
                selectedCategory === cat.name ? 'neon-border ring-2 ring-primary/50' : 'glass'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
              <div className="relative z-10">
                <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-black tracking-tight">{cat.name}</h3>
                <p className="text-sm text-white/40 group-hover:text-white/60 transition-colors">Stickers</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
