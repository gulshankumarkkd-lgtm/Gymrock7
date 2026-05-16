import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ShoppingCart, Menu, X, ArrowRight, Instagram } from 'lucide-react';
import { ContainerScroll } from '@/src/components/ui/container-scroll-animation';
import { AuroraBackground } from '@/src/components/ui/aurora-background';
import { Hero } from '@/src/components/ui/animated-hero';

const products = [
  {
    id: 1,
    name: '[PRE_ORDER] GYMROCK X LEGACY T-SHIRT [BLACK]',
    code: '(GR_LGCY_T_B)',
    price: '$45.00',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop'
  },
  {
    id: 2,
    name: '[PRE_ORDER] GYMROCK OVERSIZED HOODIE [STONE]',
    code: '(GR_OVRSZ_H_S)',
    price: '$65.00',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974&auto=format&fit=crop'
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax effects
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gymrock-white text-gymrock-black selection:bg-gymrock-darkgray selection:text-gymrock-white font-sans overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gymrock-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6 text-gymrock-white'}`}>
        <div className="px-6 md:px-12 flex justify-between items-center uppercase text-sm font-bold tracking-widest">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2 hover:opacity-70 transition-opacity z-50 relative"
          >
            {isMenuOpen ? <X size={20} className={isScrolled ? 'text-black' : 'text-white'} /> : <Menu size={20} />}
            <span className="hidden md:block">MENU</span>
          </button>
          
          <a href="#" className={`text-2xl font-black tracking-tighter ${isScrolled || isMenuOpen ? 'text-gymrock-black' : 'text-gymrock-white'} z-50 relative mix-blend-difference`}>
            GYMROCK.
          </a>
          
          <button className="flex items-center gap-2 hover:opacity-70 transition-opacity z-50 relative">
            <span className="hidden md:block">CART</span>
            <ShoppingCart size={20} />
          </button>
        </div>
      </nav>

      {/* Full Screen Menu Override */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-gymrock-white z-40 flex flex-col justify-center items-center"
        >
          <div className="flex flex-col text-center space-y-8 text-4xl sm:text-6xl font-black uppercase tracking-tighter">
            <a href="#" className="hover:text-gymrock-lightgray transition-colors">Shop</a>
            <a href="#" className="hover:text-gymrock-lightgray transition-colors">Collections</a>
            <a href="#" className="hover:text-gymrock-lightgray transition-colors">Community</a>
            <a href="#" className="hover:text-gymrock-lightgray transition-colors">About</a>
          </div>
        </motion.div>
      )}

      <main>
        {/* Hero Section */}
        <AuroraBackground className="bg-gymrock-white z-0 h-screen w-full border-b border-gymrock-lightgray">
          <Hero />
        </AuroraBackground>

        {/* Abstract Logos / Monogram Marquee */}
        <div className="py-12 border-b border-gymrock-lightgray flex justify-center items-center overflow-hidden bg-gymrock-white">
           <div className="flex gap-24 whitespace-nowrap opacity-20">
              <span className="text-4xl font-black tracking-tighter">GR.</span>
              <span className="text-4xl font-black tracking-tighter">GYMROCK</span>
              <span className="text-4xl font-black tracking-tighter">GR.</span>
              <span className="text-4xl font-black tracking-tighter">GYMROCK</span>
              <span className="text-4xl font-black tracking-tighter">GR.</span>
              <span className="text-4xl font-black tracking-tighter">GYMROCK</span>
           </div>
        </div>

        {/* Statement Section */}
        <section className="py-24 md:py-40 px-6 md:px-12 max-w-[1200px] mx-auto">
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight text-gymrock-darkgray"
          >
            Born from a shared love of the iron, rooted in a vision of authenticity and discipline expressed through what we wear. For us, it's about the struggle, on and off the gym floor, self-development, and an appreciation for the community we get to experience along the way.
          </motion.p>
        </section>

        {/* Featured Products */}
        <section className="py-20 px-6 md:px-12 bg-gymrock-lightgray">
          <div className="max-w-[1600px] mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs md:text-sm font-bold tracking-widest uppercase">( Featured Products )</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {products.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[4/5] bg-gymrock-white overflow-hidden mb-6">
                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="bg-gymrock-black text-gymrock-white px-6 py-3 text-xs font-bold uppercase tracking-widest w-full hover:bg-gymrock-darkgray transition-colors">
                        Quick Add
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-bold text-sm md:text-base uppercase tracking-wider">{product.name}</h3>
                      <p className="text-xs text-gymrock-darkgray mt-1">{product.code}</p>
                    </div>
                    <div className="font-bold text-sm md:text-base flex items-center gap-2">
                       {product.price}
                       <ArrowRight size={16} className="-rotate-45 group-hover:rotate-0 transition-transform"/>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-20 flex justify-center">
               <button className="group flex items-center gap-4 text-xs font-bold tracking-widest uppercase hover:opacity-60 transition-opacity">
                  <span className="w-8 h-[1px] bg-gymrock-black"></span>
                  ( View All Products )
                  <span className="w-8 h-[1px] bg-gymrock-black"></span>
               </button>
            </div>
          </div>
        </section>

        {/* Collection Section */}
        <section className="relative h-screen w-full overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/40 transition-colors duration-500"></div>
          <img 
            src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop" 
            alt="Legacy Collection" 
            className="w-full h-full object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
          />
          <div className="absolute top-6 md:top-12 left-6 md:left-12 z-20 text-gymrock-white">
             <h4 className="text-xs md:text-sm font-bold tracking-widest uppercase">Collection 01 & 02</h4>
          </div>
          <div className="absolute top-6 md:top-12 right-6 md:right-12 z-20 text-gymrock-white">
             <span className="text-xs md:text-sm font-bold tracking-widest uppercase border-b border-white pb-1 flex items-center gap-2">
               Shop Now <ArrowRight size={16}/>
             </span>
          </div>
          <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
             <h2 className="text-7xl md:text-9xl font-black uppercase tracking-tighter text-white">Legacy.</h2>
          </div>
        </section>

        {/* About Us Section */}
        <section className="relative h-screen w-full overflow-hidden group cursor-pointer bg-gymrock-black">
          <div className="absolute inset-0 bg-black/30 z-10 group-hover:bg-black/50 transition-colors duration-500"></div>
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="About Gymrock" 
            className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out opacity-80"
          />
          <div className="absolute top-6 md:top-12 left-6 md:left-12 z-20 text-gymrock-white">
             <h4 className="text-xs md:text-sm font-bold tracking-widest uppercase">About Us</h4>
          </div>
          <div className="absolute top-6 md:top-12 right-6 md:right-12 z-20 text-gymrock-white">
             <span className="text-xs md:text-sm font-bold tracking-widest uppercase border-b border-white pb-1 flex items-center gap-2">
               Read More <ArrowRight size={16}/>
             </span>
          </div>
          <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
             <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-white text-center">Unite the<br/>Conditioning<br/>Community.</h2>
          </div>
        </section>

        {/* Social Section */}
        <section className="relative h-[80vh] w-full overflow-hidden group cursor-pointer bg-gymrock-lightgray">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfe09ce18?q=80&w=2070&auto=format&fit=crop" 
            alt="Gymrock Community" 
            className="w-full h-full object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
          />
          <div className="absolute top-6 md:top-12 left-6 md:left-12 z-20 text-gymrock-white mix-blend-difference">
             <h4 className="text-xs md:text-sm font-bold tracking-widest uppercase">Social</h4>
          </div>
          <div className="absolute top-6 md:top-12 right-6 md:right-12 z-20 text-gymrock-white mix-blend-difference">
             <span className="text-xs md:text-sm font-bold tracking-widest uppercase border-b border-white pb-1 flex items-center gap-2">
               Instagram <Instagram size={16}/>
             </span>
          </div>
        </section>

        {/* Sub-Brand Text Divider */}
        <section className="py-24 md:py-32 bg-gymrock-white text-center px-6 border-b border-gymrock-lightgray">
           <div className="mb-8">
              <span className="text-xs font-bold tracking-widest uppercase text-gymrock-darkgray">GYMROCK © 2026<br/>ENGINEERED FOR PERFORMANCE</span>
           </div>
           <p className="max-w-2xl mx-auto text-xs md:text-sm font-bold uppercase tracking-wider text-gymrock-darkgray">
             OUR COMMUNITY IS RICH IN DISCIPLINE, DIVERSITY, AND AMBITION — PRODUCING PROGRESS IS HOW WE CARRY HOME WITH US, WHEREVER WE GO. MADE FOR US. BY US.
           </p>
           <div className="mt-12 flex justify-center opacity-30">
              <div className="w-16 h-16 border-4 border-gymrock-black rounded-full flex items-center justify-center font-black text-2xl tracking-tighter">
                GR
              </div>
           </div>
        </section>

        {/* Action Shot Carousel/Hero */}
        <section className="relative h-[70vh] w-full overflow-hidden flex items-end justify-center pb-12">
            <img 
              src="https://images.unsplash.com/photo-1554224154-22dec7ec8818?q=80&w=2070&auto=format&fit=crop" 
              alt="Runner" 
              className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
            />
            <div className="relative z-10 text-gymrock-white text-xs font-bold tracking-widest uppercase flex flex-col items-center gap-4">
               <span>( Swipe )</span>
               <div className="flex gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <div className="w-2 h-2 bg-white/30 rounded-full"></div>
                  <div className="w-2 h-2 bg-white/30 rounded-full"></div>
               </div>
            </div>
        </section>

        {/* Huge Typographic Section with Scroll Animation */}
        <section className="bg-gymrock-white flex justify-center items-center relative z-20">
           <div className="flex flex-col overflow-hidden pb-[100px] pt-[100px] w-full">
            <ContainerScroll
              titleComponent={
                <>
                  <h2 className="text-4xl md:text-[6rem] font-black uppercase tracking-tighter leading-[0.8] text-center text-gymrock-black mb-8">
                    More Than<br/>
                    <span className="text-gymrock-darkgray">Just Gym</span>
                  </h2>
                </>
              }
            >
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
                alt="Gymrock Performance"
                className="mx-auto rounded-2xl object-cover h-full object-center w-full"
                draggable={false}
              />
            </ContainerScroll>
          </div>
        </section>

        <div className="flex justify-center pb-32 bg-gymrock-white">
           <img src="https://images.unsplash.com/photo-1526506114642-54bc677332da?q=80&w=1000&auto=format&fit=crop" className="w-[300px] h-[400px] object-cover" alt="Lifter" />
        </div>

        {/* Giving Back / Community Impact */}
        <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto border-t border-gymrock-lightgray">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
              <div>
                 <h3 className="text-sm font-bold font-sans uppercase tracking-widest mb-4">Giving Back</h3>
                 <p className="text-sm text-gymrock-darkgray leading-relaxed max-w-lg">
                    We never set out to be just a clothing brand. Gymrock is as much about culture as it is about the iron — and part of that is showing up for the communities we belong to. From day one, we've believed in using the platform we're building to give back.
                 </p>
              </div>
           </div>

           <div className="mb-20">
              <h3 className="text-lg font-bold uppercase tracking-widest border-b border-gymrock-black pb-4 mb-4">Our Greater Community</h3>
           </div>

           <div className="space-y-32">
              {/* Community Block 1 */}
              <div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div className="md:col-span-1">
                       <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Fairways to Africa</h4>
                       <p className="text-sm text-gymrock-darkgray">Bespoke fitness travel. Like our clients, we are athletes. We seek unique experiences whilst pushing our limits around the world.</p>
                    </div>
                 </div>
                 <div className="relative aspect-[21/9] w-full overflow-hidden group cursor-pointer">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10"></div>
                    <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700" alt="Landscape" />
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <span className="text-white text-xs font-bold uppercase tracking-widest border-b border-white pb-1">( Visit Website )</span>
                    </div>
                 </div>
              </div>

              {/* Community Block 2 */}
              <div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div className="md:col-span-1">
                       <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Startwell Foundation</h4>
                       <p className="text-sm text-gymrock-darkgray">We take action by designing, producing, and delivering nutrient-rich meals directly to vulnerable communities to fuel their potential.</p>
                    </div>
                 </div>
                 <div className="relative aspect-[21/9] w-full overflow-hidden group cursor-pointer bg-gymrock-lightgray">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors z-10"></div>
                    <img src="https://images.unsplash.com/photo-1514995669114-6081e934b693?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale scale-100 group-hover:scale-105 transition-transform duration-700" alt="Foundation" />
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <span className="text-white text-xs font-bold uppercase tracking-widest border-b border-white pb-1">( Visit Website )</span>
                    </div>
                 </div>
              </div>

           </div>
        </section>

        {/* Footer */}
        <footer className="bg-gymrock-lightgray pt-32 pb-12 px-6 md:px-12 mt-20">
           
           <div className="flex justify-center items-center mb-32 opacity-20 gap-8 lg:gap-24">
              <span className="text-4xl text-gymrock-black">✦</span>
              <div className="w-48 h-48 border-8 border-gymrock-black rounded-tl-full rounded-tr-full rounded-br-full transform -rotate-45"></div>
              <div className="w-40 h-40 border-8 border-gymrock-black rounded-full flex items-center justify-center text-7xl font-black tracking-tighter">GR</div>
           </div>

           <div className="max-w-[1400px] mx-auto border-t border-gymrock-black pt-12">
              <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-12 text-sm">
                 <div className="col-span-1 md:col-span-4 lg:col-span-2">
                    <h4 className="font-bold uppercase tracking-widest mb-2">Gymrock Athletics Club</h4>
                    <p className="text-gymrock-darkgray uppercase text-xs tracking-wider mb-8">A modern expression of performance.</p>
                    
                    <form className="space-y-4">
                       <input type="text" placeholder="NAME / SURNAME" className="w-full bg-transparent border-b border-gymrock-black/20 pb-2 focus:outline-none focus:border-gymrock-black text-xs uppercase tracking-wider placeholder:text-gymrock-darkgray/50 transition-colors" />
                       <input type="email" placeholder="EMAIL" className="w-full bg-transparent border-b border-gymrock-black/20 pb-2 focus:outline-none focus:border-gymrock-black text-xs uppercase tracking-wider placeholder:text-gymrock-darkgray/50 transition-colors" />
                       <button type="submit" className="text-xs font-bold uppercase tracking-widest hover:opacity-50 transition-opacity">Submit</button>
                    </form>
                 </div>

                 <div className="col-span-1 lg:col-span-1">
                    <h4 className="font-bold uppercase tracking-widest mb-6">Site Index</h4>
                    <ul className="space-y-3 text-xs tracking-wider uppercase text-gymrock-darkgray">
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">Shop Now</a></li>
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">Home</a></li>
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">About Us</a></li>
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">Contact Us</a></li>
                    </ul>
                 </div>

                 <div className="col-span-1 lg:col-span-1">
                    <h4 className="font-bold uppercase tracking-widest mb-6">Social</h4>
                    <ul className="space-y-3 text-xs tracking-wider uppercase text-gymrock-darkgray">
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">Instagram</a></li>
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">TikTok</a></li>
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">YouTube</a></li>
                    </ul>
                 </div>

                 <div className="col-span-1 lg:col-span-1">
                    <h4 className="font-bold uppercase tracking-widest mb-6">Get in touch</h4>
                    <ul className="space-y-3 text-xs tracking-wider uppercase text-gymrock-darkgray">
                       <li>hello@gymrock.com</li>
                       <li>+1 234 567 8900</li>
                    </ul>
                 </div>

                 <div className="col-span-1 lg:col-span-1">
                    <h4 className="font-bold uppercase tracking-widest mb-6">Legal</h4>
                    <ul className="space-y-3 text-xs tracking-wider uppercase text-gymrock-darkgray">
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">Privacy Policy</a></li>
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">Refunds</a></li>
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">Shipping</a></li>
                       <li><a href="#" className="hover:text-gymrock-black transition-colors">Terms of Service</a></li>
                    </ul>
                 </div>
              </div>

              <div className="mt-24 text-center text-xs tracking-widest font-bold uppercase pt-8 border-t border-gymrock-black/10">
                 ALL RIGHTS RESERVED _ GYMROCK©2026<br/>
                 <span className="text-[10px] text-gymrock-darkgray mix-blend-multiply mt-2 block">POWERED BY PERFORMANCE</span>
              </div>
           </div>
        </footer>
      </main>
    </div>
  );
}
