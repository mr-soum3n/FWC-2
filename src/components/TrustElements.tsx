import { Truck, ShieldCheck, Droplets, Zap } from 'lucide-react';

const trustItems = [
  {
    icon: <Truck className="text-primary" size={24} />,
    title: "Pan India Delivery",
    desc: "Fast shipping to your doorstep"
  },
  {
    icon: <ShieldCheck className="text-primary" size={24} />,
    title: "Premium Vinyl",
    desc: "High-grade durable material"
  },
  {
    icon: <Droplets className="text-primary" size={24} />,
    title: "Waterproof",
    desc: "Weather-resistant quality"
  },
  {
    icon: <Zap className="text-primary" size={24} />,
    title: "UV Resistant",
    desc: "Colors that never fade"
  }
];

export default function TrustElements() {
  return (
    <section className="py-12 border-y border-white/5 bg-white/[0.02]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base">{item.title}</h3>
                <p className="text-xs text-white/40">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
