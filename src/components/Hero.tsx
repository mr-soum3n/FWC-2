import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-6">
              🔥 Premium Vinyl Quality
            </span>
            <h1 className="text-5xl md:text-7xl font-black leading-[0.9] mb-6 tracking-tighter">
              UPGRADE YOUR RIDE.<br />
              <span className="text-primary neon-glow">STICK DIFFERENT.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl">
              Premium stickers for bikes, helmets & street style. 
              Waterproof, UV resistant, and built to last the ride.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#products" 
                className="px-8 py-4 bg-primary text-black font-bold rounded-full flex items-center justify-center gap-2 hover:scale-105 transition-transform"
              >
                Shop Now <ArrowRight size={20} />
              </a>
              <a 
                href="#categories" 
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                View Categories
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Stickers Mockup (Visual Interest) */}
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative w-full h-full"
        >
           <div className="absolute top-1/4 right-1/4 w-64 h-64 glass rounded-2xl rotate-12 flex items-center justify-center p-4">
              <img src="https://picsum.photos/seed/sticker1/300/300" alt="Sticker 1" className="w-full h-full object-cover rounded-lg" />
           </div>
           <div className="absolute bottom-1/4 right-1/3 w-48 h-48 glass rounded-2xl -rotate-12 flex items-center justify-center p-4">
              <img src="https://picsum.photos/seed/sticker2/300/300" alt="Sticker 2" className="w-full h-full object-cover rounded-lg" />
           </div>
        </motion.div>
      </div>
    </section>
  );
}
