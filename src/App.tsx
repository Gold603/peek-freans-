import { 
  Cookie, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  ArrowRight, 
  ShoppingBag, 
  Tag, 
  Users, 
  Heart,
  Truck,
  Timer
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 w-full z-[100] px-6 md:px-12 py-4 glass flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-caramel rounded-full flex items-center justify-center shadow-lg">
        <Cookie className="text-chocolate w-6 h-6" />
      </div>
      <div>
        <h1 className="font-serif text-lg leading-none text-cream">Peek Freans</h1>
        <span className="text-[10px] uppercase tracking-widest text-biscuit font-medium">Outlet Store</span>
      </div>
    </div>
    
    <div className="hidden md:flex items-center gap-8">
      {['Products', 'Specials', 'Story', 'Location'].map((item) => (
        <a key={item} href={`#${item.toLowerCase()}`} className="text-xs uppercase tracking-widest text-biscuit hover:text-caramel transition-colors font-semibold">
          {item}
        </a>
      ))}
      <a href="#location" className="bg-caramel hover:bg-biscuit transition-all text-chocolate px-5 py-2 rounded-full text-xs font-bold shadow-md transform hover:scale-105">
        Visit Us Now
      </a>
    </div>
  </nav>
);

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-chocolate flex flex-col md:flex-row items-center pt-24 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-caramel/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] left-[10%] w-[300px] h-[300px] bg-deep-red/10 rounded-full blur-[100px]" />
      </div>

      {/* Floating Cookie Decoration */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-20 hidden lg:block"
      >
        <div className="w-64 h-64 border-2 border-caramel/10 rounded-full flex items-center justify-center">
          <div className="w-48 h-48 border border-caramel/20 rounded-full flex items-center justify-center">
            <Cookie className="text-caramel/20 w-12 h-12" />
          </div>
        </div>
      </motion.div>

      <div className="flex-1 px-8 md:px-16 lg:px-24 py-12 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-caramel/20 border border-caramel/40 px-4 py-1 rounded-full mb-6">
            <span className="w-2 h-2 bg-caramel rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-biscuit tracking-widest uppercase">Mondelez Official Outlet</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-black text-cream leading-[1.05] mb-6">
            The Legend of <br />
            <em className="text-caramel not-italic">Sweet Savings</em>
          </h1>
          
          <p className="text-biscuit/80 text-lg md:text-xl font-light leading-relaxed max-w-lg mb-10">
            Industrial heritage meets direct-to-you freshness. Discover East York's hidden gem for bulk biscuits, fresh batches, and nostalgic favorites.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-caramel p-0.5 rounded-full shadow-xl shadow-caramel/20 transform transition-transform hover:scale-105 active:scale-95">
              <span className="bg-caramel px-8 py-4 rounded-full flex items-center gap-2 text-chocolate font-bold text-sm">
                View Weekly Deals <ChevronRight className="w-4 h-4" />
              </span>
            </button>
            <button className="border border-caramel/40 px-8 py-4 rounded-full text-biscuit hover:bg-caramel/10 transition-colors font-bold text-sm">
              Our Location
            </button>
          </div>

          <div className="mt-16 flex gap-12 border-t border-caramel/20 pt-8">
            {[
              { num: '40%+', label: 'Bulk Savings' },
              { num: '50+', label: 'Cookie Types' },
              { num: 'Est.', label: 'Local History' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-serif text-2xl text-caramel font-bold">{stat.num}</div>
                <div className="text-[10px] text-biscuit/60 uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="flex-1 flex justify-center items-center py-12 relative z-10">
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.2 }}
           className="relative group"
        >
          <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-gradient-to-br from-caramel/20 to-transparent rounded-full border border-caramel/30 flex items-center justify-center p-8">
            <div className="w-full h-full bg-chocolate rounded-full shadow-2xl flex flex-col items-center justify-center border-4 border-caramel/40">
              <Cookie className="w-24 h-24 text-caramel mb-4 drop-shadow-2xl" />
              <div className="font-serif text-xl text-biscuit tracking-widest uppercase">Premium Batches</div>
            </div>
          </div>
          
          {/* Orbiting Chips */}
          <div className="absolute top-10 left-0 bg-chocolate/80 backdrop-blur-md px-4 py-2 rounded-full border border-caramel/30 text-biscuit text-xs font-bold animate-bounce shadow-xl">
             Bulk Bags Available
          </div>
          <div className="absolute bottom-20 -right-10 bg-caramel px-4 py-2 rounded-full text-chocolate text-xs font-bold shadow-xl">
             Fresh Daily
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ScrollingStrip = () => (
  <div className="bg-caramel py-4 overflow-hidden border-y border-chocolate/10 relative z-20">
    <div className="flex whitespace-nowrap animate-scroll">
      {[...Array(10)].map((_, i) => (
         <div key={i} className="flex items-center gap-12 mx-6">
            <span className="flex items-center gap-2 text-chocolate font-bold uppercase tracking-tighter text-sm">
              <Tag className="w-4 h-4" /> Unbeatable Outlet Prices
            </span>
            <span className="flex items-center gap-2 text-chocolate font-bold uppercase tracking-tighter text-sm">
              <ShoppingBag className="w-4 h-4" /> Freshly Boxed Bulks
            </span>
            <span className="flex items-center gap-2 text-chocolate font-bold uppercase tracking-tighter text-sm">
              <Timer className="w-4 h-4" /> Open 7 Days A Week
            </span>
            <span className="flex items-center gap-2 text-chocolate font-bold uppercase tracking-tighter text-sm">
              <Heart className="w-4 h-4" /> Toronto Heritage
            </span>
         </div>
      ))}
    </div>
  </div>
);

const Features = () => {
  const features = [
    {
      title: "Bulk Savings",
      desc: "Industrial-sized offerings you won't find at typical grocery retailers.",
      icon: <Tag className="w-6 h-6 text-cream" />,
      tag: "40% Savings"
    },
    {
      title: "Outlet Exclusives",
      desc: "Limited runs and specialty boxes fresh from the production line.",
      icon: <Cookie className="w-6 h-6 text-cream" />,
      tag: "Unique Batch"
    },
    {
      title: "Daily Fresh",
      desc: "Constant rotation ensuring you get the crispest textures every time.",
      icon: <Truck className="w-6 h-6 text-cream" />,
      tag: "Stock Updates"
    },
    {
      title: "East York Roots",
      desc: "Proudly serving the community as a local landmark for decades.",
      icon: <MapPin className="w-6 h-6 text-cream" />,
      tag: "Since 1980s"
    }
  ];

  return (
    <section id="specials" className="py-24 px-8 md:px-16 bg-cream/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="text-xs font-bold text-caramel uppercase tracking-[0.2em] mb-4">Why Choose Us</div>
          <h2 className="font-serif text-4xl md:text-5xl font-black text-chocolate mb-8 leading-tight">
            The Best Kept Secret <br /> in Ontario East
          </h2>
          
          <div className="space-y-6">
            {features.map((f, i) => (
              <motion.div 
                whileHover={{ x: 10 }}
                key={i} 
                className="flex gap-6 p-6 bg-warm-white rounded-2xl border border-caramel/10 group shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-caramel to-accent rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform">
                  {f.icon}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-chocolate">{f.title}</h3>
                    <span className="text-[9px] bg-caramel/10 text-caramel px-2 py-0.5 rounded-full font-bold uppercase">{f.tag}</span>
                  </div>
                  <p className="text-sm text-chocolate/70 leading-relaxed max-w-sm">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="bg-chocolate p-12 rounded-[2rem] text-center shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-caramel/10 rounded-full blur-2xl group-hover:bg-caramel/20 transition-colors" />
            <div className="font-serif text-[10rem] text-caramel leading-none font-black opacity-90 drop-shadow-xl">4.8</div>
            <div className="flex justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-caramel text-caramel" />)}
            </div>
            <p className="text-biscuit uppercase tracking-widest text-xs font-bold">Google Community Rating</p>
            <div className="grid grid-cols-2 gap-4 mt-8">
               <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="text-2xl font-serif text-caramel font-bold italic">1.2k+</div>
                  <div className="text-[10px] text-biscuit/50 uppercase font-bold tracking-widest">Reviews</div>
               </div>
               <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="text-2xl font-serif text-caramel font-bold italic">100%</div>
                  <div className="text-[10px] text-biscuit/50 uppercase font-bold tracking-widest">Sweet</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ emoji, title, price, tag, color }: { emoji: string, title: string, price: string, tag: string, color: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-warm-white p-8 rounded-2xl border border-caramel/10 shadow-sm hover:shadow-xl transition-all relative group overflow-hidden"
  >
    <div className={`absolute top-0 left-0 w-full h-1 ${color} scale-x-0 group-hover:scale-x-100 transition-transform origin-left`} />
    <span className="text-5xl block mb-6 drop-shadow-md">{emoji}</span>
    <span className="text-[10px] bg-caramel/10 text-caramel px-3 py-1 rounded-full font-bold uppercase tracking-widest mb-3 inline-block">
      {tag}
    </span>
    <h3 className="font-serif text-2xl font-bold text-chocolate mb-3">{title}</h3>
    <p className="text-sm text-chocolate/60 leading-relaxed mb-6">
      Bulk sizes available for all varieties. Freshly sealed and ready for your pantry.
    </p>
    <div className="flex justify-between items-center pt-6 border-t border-chocolate/5">
      <div className="text-deep-red font-bold font-serif text-xl tracking-tight">{price}</div>
      <button className="text-caramel hover:text-accent font-bold text-sm flex items-center gap-1 group/btn">
        Details <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  </motion.div>
);

const Products = () => (
  <section id="products" className="py-24 px-8 md:px-16 container mx-auto">
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
      <div>
        <div className="text-xs font-bold text-caramel uppercase tracking-[0.2em] mb-4">Our Collections</div>
        <h2 className="font-serif text-4xl md:text-5xl font-black text-chocolate leading-tight">
          Boxed to Perfection
        </h2>
      </div>
      <button className="bg-chocolate text-cream px-8 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-caramel transition-colors">
        Full Availability List <ShoppingBag className="w-4 h-4" />
      </button>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <ProductCard emoji="🍪" title="Fruit Cremes" price="Outlet Deals" tag="Top Seller" color="bg-caramel" />
      <ProductCard emoji="🍫" title="Chocolate Medley" price="Bulk Savings" tag="Fan Favorite" color="bg-deep-red" />
      <ProductCard emoji="🥐" title="Shortbread Classics" price="Limited Batch" tag="Seasonal" color="bg-accent" />
      <ProductCard emoji="🍯" title="Honey Bran" price="Family Value" tag="Wholesome" color="bg-caramel" />
      <ProductCard emoji="🫐" title="Berry Delights" price="Everyday Low" tag="Sweet Treat" color="bg-deep-red" />
      <ProductCard emoji="🍥" title="Assorted Gifts" price="Custom Sets" tag="Perfect Gift" color="bg-accent" />
    </div>
  </section>
);

const LocationInfo = () => (
  <section id="location" className="py-24 px-8 md:px-16 bg-chocolate text-cream relative">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
      <motion.div 
         initial={{ opacity: 0, x: -30 }} 
         whileInView={{ opacity: 1, x: 0 }}
         viewport={{ once: true }}
      >
        <div className="text-xs font-bold text-caramel uppercase tracking-[0.2em] mb-4">Find Us</div>
        <h2 className="font-serif text-4xl md:text-6xl font-black mb-8 leading-tight">
          Visit the <br /> <em className="text-caramel not-italic">Cookie Sanctuary</em>
        </h2>
        
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
              <MapPin className="w-6 h-6 text-caramel" />
            </div>
            <div>
              <div className="text-xl font-bold mb-1">East York Outlet</div>
              <p className="text-biscuit/60 leading-relaxed max-w-sm">
                5 Bermondsey Rd, East York, <br />
                Toronto, ON M4B 2T5, Canada
              </p>
              <button className="mt-4 text-caramel font-bold flex items-center gap-2 text-sm hover:underline">
                 Get Directions <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
              <Clock className="w-6 h-6 text-caramel" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-xl font-bold">Outlet Hours</div>
                <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> Open Now
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 text-sm">
                {[
                  { day: 'Monday', time: '9am - 8pm' },
                  { day: 'Tuesday', time: '9am - 8pm' },
                  { day: 'Wednesday', time: '9am - 8pm' },
                  { day: 'Thursday', time: '9am - 9pm' },
                  { day: 'Friday', time: '9am - 9pm' },
                  { day: 'Saturday', time: '10am - 7pm' },
                  { day: 'Sunday', time: '11am - 6pm' },
                ].map((item, i) => (
                   <div key={i} className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-biscuit/60">{item.day}</span>
                      <span className="font-bold">{item.time}</span>
                   </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="relative h-[500px] w-full rounded-3xl overflow-hidden grayscale contrast-125 border border-white/10 shadow-2xl">
         <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.281035222718!2d-79.3101185!3d43.7047321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4d008778847ff%3A0xe21d46c8230559a6!2s5%20Bermondsey%20Rd%2C%20East%20York%2C%20ON%20M4B%202T5!5e0!3m2!1sen!2sca!4v1715065432321!5m2!1sen!2sca" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
         />
         <div className="absolute inset-0 pointer-events-none border-[20px] border-chocolate/40" />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-chocolate py-12 px-8 border-t border-white/5">
    <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-caramel rounded-full flex items-center justify-center">
          <Cookie className="text-chocolate w-4 h-4" />
        </div>
        <div className="font-serif text-cream italic font-bold">Peek Freans Outlet</div>
      </div>
      
      <div className="text-biscuit/40 text-[10px] uppercase font-bold tracking-[0.3em]">
        Part of the Mondelez International Family
      </div>
      
      <div className="text-biscuit/60 text-xs">
        &copy; {new Date().getFullYear()} Peek Freans Outlet Store. All Rights Reserved.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="relative selection:bg-caramel selection:text-chocolate">
      <div className="noise-overlay" />
      <Navbar />
      <Hero />
      <ScrollingStrip />
      <Features />
      <Products />
      <LocationInfo />
      <Footer />
    </div>
  );
}
