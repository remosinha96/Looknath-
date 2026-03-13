import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X, ShoppingBag, ChevronRight, Instagram, Facebook, Twitter, Phone, Truck, MapPin } from 'lucide-react';
import { MENU_DATA } from './constants';
import { MenuItem, CartItem } from './types';
import Cart from './components/Cart';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [showAllGallery, setShowAllGallery] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = ['All', 'Biriyani', 'Fried Rice', 'Kosha (Curry)', 'Paratha', 'Roti-Torka', 'Burger', 'Snacks', 'Momo'];

  const filteredMenu = activeCategory === 'All' 
    ? MENU_DATA 
    : MENU_DATA.filter(item => item.category === activeCategory);

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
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

  const handleCheckout = () => {
    const orderDetails = cartItems.map(item => `${item.name} x ${item.quantity} - ₹${item.price * item.quantity}`).join('\n');
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const message = encodeURIComponent(`New Order from Lokenath Restaurant Website:\n\n${orderDetails}\n\nTotal: ₹${total}\n\nPlease confirm my order.`);
    const whatsappUrl = `https://wa.me/919435645513?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    
    setIsCartOpen(false);
    setShowCheckoutSuccess(true);
    setCartItems([]);
    setTimeout(() => setShowCheckoutSuccess(false), 5000);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Our Menu', href: '#menu' },
    { name: 'Special Dishes', href: '#menu' },
    { name: 'Order Online', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'Location / Find Us', href: '#location' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'py-4 bg-black/40 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
            <a href="#" className="flex flex-col leading-none">
              <span className="text-xl font-light tracking-[0.3em] uppercase">Lokenath</span>
              <span className="text-[10px] tracking-[0.5em] uppercase text-zinc-500 mt-1">Restaurant</span>
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.slice(0, 4).map((item) => (
              <a key={item.name} href={item.href} className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors">
                {item.name}
              </a>
            ))}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
          </div>

          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 hover:bg-white/10 rounded-full transition-colors group"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ 
              opacity: 1, 
              x: 0,
              transition: {
                staggerChildren: 0.07,
                delayChildren: 0.2,
                ease: [0.16, 1, 0.3, 1],
                duration: 0.8
              }
            }}
            exit={{ opacity: 0, x: '-100%', transition: { duration: 0.4 } }}
            className="fixed inset-0 z-50 bg-black backdrop-blur-2xl flex flex-col p-8"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-white/10 rounded-full">
                <X className="w-8 h-8" />
              </button>
            </div>
            <motion.div 
              variants={{
                open: {
                  transition: {
                    staggerChildren: 0.07,
                    delayChildren: 0.2
                  }
                }
              }}
              initial="closed"
              animate="open"
              className="flex flex-col gap-6 overflow-y-auto max-h-[70vh] pr-4"
            >
              {navItems.map((item) => (
                <motion.a 
                  key={item.name} 
                  href={item.href} 
                  variants={{
                    closed: { opacity: 0, x: -20 },
                    open: { opacity: 1, x: 0 }
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl md:text-2xl font-light tracking-widest uppercase hover:text-zinc-400 transition-colors block"
                >
                  {item.name}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070" 
            alt="Hero Background" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-40 scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-[#050505]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-6 leading-tight"
          >
            Lokenath <span className="italic font-serif">Restaurant & Hotel</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-zinc-400 font-light tracking-wide mb-12 max-w-2xl mx-auto"
          >
            Delicious Restaurant Food at Your Doorstep
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <a 
              href="tel:6003982241" 
              className="inline-flex items-center gap-3 px-8 py-3.5 bg-yellow-400 text-black rounded-full uppercase tracking-[0.2em] text-xs font-bold hover:bg-yellow-500 transition-all group shadow-[0_0_20px_rgba(250,204,21,0.3)]"
            >
              Order Now
              <Phone className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
            </a>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <div className="w-[1px] h-12 bg-white" />
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 md:py-32 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-4">Our Selection</p>
            <h2 className="text-5xl font-light tracking-tight">Seasonal Menu</h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 md:px-6 py-1.5 md:py-2 rounded-full text-[10px] md:text-xs uppercase tracking-widest transition-all border ${activeCategory === cat ? 'bg-white text-black border-white' : 'bg-transparent text-zinc-500 border-white/10 hover:border-white/30'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-2 gap-x-4 md:gap-x-8 gap-y-12 md:gap-y-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] mb-6 overflow-hidden bg-zinc-900 rounded-2xl border border-white/5">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <button 
                    onClick={() => addToCart(item)}
                    className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 py-2 md:py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white uppercase tracking-widest text-[8px] md:text-[10px] font-bold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all hover:bg-white hover:text-black"
                  >
                    Add to Selection
                  </button>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-start mb-2 gap-1">
                  <h3 className="text-base md:text-xl font-light tracking-tight group-hover:text-zinc-300 transition-colors">{item.name}</h3>
                  <span className="text-sm md:text-lg font-light text-zinc-400">₹{item.price}</span>
                </div>
                <p className="text-zinc-500 text-[10px] md:text-sm font-light leading-relaxed line-clamp-2 md:line-clamp-none">{item.description}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* How to Order Section */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-4">Simple Steps</p>
            <h2 className="text-4xl font-light tracking-tight">How to Order</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Select Dishes', desc: 'Browse our menu and add your favorite items to your selection.' },
              { step: '02', title: 'Review Cart', desc: 'Check your selection and adjust quantities as needed.' },
              { step: '03', title: 'Confirm via WhatsApp', desc: 'Click the WhatsApp button to send your order details directly to us.' }
            ].map((item) => (
              <div key={item.step} className="text-center space-y-4">
                <span className="text-6xl font-serif italic text-white/10 block">{item.step}</span>
                <h3 className="text-xl font-light tracking-wide">{item.title}</h3>
                <p className="text-zinc-500 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-4">Visual Journey</p>
            <h2 className="text-5xl font-light tracking-tight">Our Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG_20260313_101254.jpg',
              'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG_20260313_101235.jpg',
              'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG_20260313_101214.jpg',
              'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG_20260313_101144.jpg',
              'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&q=80&w=800',
            ].slice(0, showAllGallery ? 8 : 4).map((img, i) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                key={i} 
                className="aspect-square overflow-hidden rounded-2xl border border-white/5 group"
              >
                <img src={img} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <button 
              onClick={() => setShowAllGallery(!showAllGallery)}
              className="px-8 py-3 border border-white/10 rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              {showAllGallery ? 'Show Less' : 'View More'}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="space-y-8">
            <div className="flex flex-col leading-none">
              <span className="text-xl font-light tracking-[0.3em] uppercase">Lokenath</span>
              <span className="text-[10px] tracking-[0.5em] uppercase text-zinc-500 mt-1">Restaurant</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Experience the pinnacle of fine dining where every dish is a masterpiece and every moment is unforgettable.
            </p>
            <div className="flex gap-6">
              <Instagram className="w-5 h-5 text-zinc-500 hover:text-white cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 text-zinc-500 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-zinc-500 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-white mb-8">Hours</h4>
            <ul className="space-y-4 text-sm text-zinc-500 font-light">
              <li>Mon - Thu: 17:00 - 22:00</li>
              <li>Fri - Sat: 17:00 - 23:30</li>
              <li>Sun: 12:00 - 21:00</li>
            </ul>
          </div>

          <div id="location">
            <h4 className="text-xs uppercase tracking-[0.3em] text-white mb-8">Location</h4>
            <ul className="space-y-4 text-sm text-zinc-500 font-light">
              <li>Ramkrishna Nagar Rd</li>
              <li>Kalinagar Pt II, Assam</li>
              <li>788166</li>
              <li className="pt-2">
                <a 
                  href="https://maps.app.goo.gl/j5rkF7LZupn4pHacA" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white hover:text-zinc-300 transition-colors underline underline-offset-4 decoration-white/20"
                >
                  View on Google Maps
                </a>
              </li>
            </ul>
          </div>

          <div id="contact">
            <h4 className="text-xs uppercase tracking-[0.3em] text-white mb-8">Contact</h4>
            <ul className="space-y-4 text-sm text-zinc-500 font-light">
              <li>Phone: +91 94356 45513</li>
              <li>Email: info@lokenathrestaurant.com</li>
              <li className="pt-4">
                <a 
                  href="tel:+919435645513"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 rounded-full text-white hover:bg-white hover:text-black transition-all text-xs uppercase tracking-widest"
                >
                  Call to Order
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-zinc-600">
          <p>© 2026 Lokenath Restaurant Group. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Floating Call Button (Mobile) */}
      <div className="fixed bottom-6 right-6 z-40 lg:hidden">
        <a 
          href="tel:+919435645513"
          className="flex items-center justify-center w-14 h-14 bg-white text-black rounded-full shadow-2xl hover:scale-110 transition-transform"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>

      {/* Cart Sidebar */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      {/* Checkout Success Popup */}
      <AnimatePresence>
        {showCheckoutSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 bg-white text-black px-8 py-4 rounded-full shadow-2xl flex items-center gap-4"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold">Order received. We await your arrival.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1.05); }
          100% { transform: scale(1.15); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
      `}</style>
    </div>
  );
}
