
import React, { useState, useEffect, useCallback } from 'react';
import { Logo, MENU_ITEMS, PHONE_NUMBER } from './constants';
import { MenuItem, CartItem } from './types';
import MenuCard from './components/MenuCard';
import OrderDashboard from './components/OrderDashboard';
import OrderModal from './components/OrderModal';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsDashboardOpen(true);
  }, []);

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const handlePlaceOrder = () => {
    setIsDashboardOpen(false);
    setIsOrderModalOpen(true);
  };

  const handleSubmitOrder = (name: string, address: string) => {
    const orderItemsText = cart
      .map(item => `✅ ${item.name} x${item.quantity} = Rs. ${item.price * item.quantity}`)
      .join('\n');
    
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    const message = 
      `🍟 *NEW ORDER - SOOJAL'S FAST FOOD* 🍟\n\n` +
      `👤 *Customer:* ${name}\n` +
      `📍 *Address:* ${address}\n\n` +
      `🛒 *Items:* \n${orderItemsText}\n\n` +
      `💰 *Total Bill:* *Rs. ${total}*\n\n` +
      `Please confirm my order from Makli Branch! 🙏`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    setIsOrderModalOpen(false);
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-yellow-500/30 font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-[70] transition-all duration-500 ${
          isScrolled || isMobileMenuOpen 
          ? 'bg-slate-950/98 backdrop-blur-2xl py-3 border-b border-white/10 shadow-2xl' 
          : 'bg-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-4 group">
            <Logo className="w-10 h-10 sm:w-14 sm:h-14 transition-transform group-hover:scale-110" />
            <div className="hidden sm:block text-left">
              <h1 className="font-playfair text-xl font-bold text-white leading-none">Soojal’s</h1>
              <p className="text-[9px] uppercase tracking-[0.4em] text-yellow-500 font-black">Fast Food Makli</p>
            </div>
          </button>
          
          <div className="flex items-center gap-4 sm:gap-8">
            <div className="hidden md:flex gap-10 text-[10px] font-black uppercase tracking-[0.2em]">
              <button onClick={() => scrollToSection('selection')} className="text-white hover:text-yellow-400 transition-colors">Selection</button>
              <button onClick={() => scrollToSection('location')} className="text-white hover:text-yellow-400 transition-colors">Outlet</button>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsDashboardOpen(true)}
                className="relative p-3 bg-white/5 border border-white/10 rounded-xl text-white hover:text-yellow-400 transition-all shadow-xl active:scale-90"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-black w-5 h-5 flex items-center justify-center rounded-full border border-slate-950">
                    {cart.reduce((a, b) => a + b.quantity, 0)}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-3 bg-white/5 border border-white/10 rounded-xl text-white"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden absolute top-full left-0 w-full bg-slate-950/98 backdrop-blur-3xl border-b border-white/10 transition-all duration-300 ease-in-out overflow-hidden shadow-2xl ${
            isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="flex flex-col p-8 gap-8 text-center text-[11px] font-black uppercase tracking-[0.3em]">
            <button onClick={() => scrollToSection('selection')} className="text-white hover:text-yellow-500">Menu Selection</button>
            <button onClick={() => scrollToSection('location')} className="text-white hover:text-yellow-500">Find Us</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-20 scale-105"
            alt=""
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/20 to-slate-950"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 mb-10 border border-yellow-500/20 bg-yellow-500/5 rounded-full backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="text-yellow-500 font-black text-[10px] uppercase tracking-[0.4em]">Makli City's Top Choice</span>
          </div>
          
          <h1 className="font-playfair text-6xl sm:text-8xl lg:text-9xl font-bold text-white mb-8 leading-[0.9] italic">
            Elite <br className="sm:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-yellow-500 to-red-600 bg-[length:200%_auto] animate-[gradient_6s_linear_infinite]">Flavors</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-xl mb-14 font-light leading-relaxed px-4 opacity-80">
            Professional fast food for the people of Makli. Freshly prepared, perfectly seasoned.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center px-8">
            <button 
              onClick={() => scrollToSection('selection')}
              className="w-full sm:w-auto px-12 py-5 bg-gradient-to-tr from-red-600 to-yellow-500 text-white font-black uppercase tracking-widest text-[11px] rounded-2xl shadow-2xl hover:scale-105 transition-all"
            >
              Order Now
            </button>
            <button 
              onClick={() => scrollToSection('location')}
              className="w-full sm:w-auto px-12 py-5 bg-white/5 backdrop-blur-xl border border-white/10 text-white font-black uppercase tracking-widest text-[11px] rounded-2xl hover:bg-white/10 transition-all"
            >
              Our Store
            </button>
          </div>
        </div>
      </header>

      {/* Menu Section */}
      <section id="selection" className="py-32 relative bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-[11px] font-black text-red-500 uppercase tracking-[0.6em] mb-4">Master Menu</h2>
            <h3 className="text-4xl sm:text-7xl font-playfair font-bold text-white mb-8 italic text-center">Our Specialties</h3>
            <div className="w-20 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-14">
            {MENU_ITEMS.map((item) => (
              <MenuCard key={item.id} item={item} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-32 bg-slate-950 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-[11px] font-black text-yellow-500 uppercase tracking-[0.6em] mb-4">Location</h2>
              <h3 className="text-4xl sm:text-7xl font-playfair font-bold text-white mb-12 italic">Visit Us</h3>
              <div className="space-y-12">
                <div className="flex gap-8 items-start">
                  <div className="bg-yellow-500/10 p-5 rounded-3xl text-yellow-500 border border-yellow-500/20 shadow-xl">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-white mb-1 uppercase tracking-tighter italic">Makli Hub</h4>
                    <p className="text-slate-400 text-lg leading-relaxed font-light">
                      Near Dubai Store,<br />
                      Ghullamullah Road, Makli.
                    </p>
                  </div>
                </div>

                <div className="flex gap-8 items-start">
                  <div className="bg-red-500/10 p-5 rounded-3xl text-red-500 border border-red-500/20 shadow-xl">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-white mb-1 uppercase tracking-tighter italic">Order Line</h4>
                    <p className="text-yellow-500 text-4xl font-black font-mono tracking-tighter">0320 2604703</p>
                    <p className="text-slate-500 text-[11px] mt-2 uppercase tracking-widest font-bold">Manager: Soojal</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 w-full h-[450px] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-slate-900">
              <iframe 
                title="Makli Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14502.836853235654!2d67.8860276!3d24.753556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394cc2a8f8959f63%3A0x6b72a084606f34e6!2sMakli%2C%20Thatta%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1715783456789!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                className="grayscale contrast-125 brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Extreme Minimalist Footer */}
      <footer className="bg-slate-950 py-16 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <Logo className="w-16 h-16 mx-auto mb-8" />
          <h3 className="font-playfair text-2xl font-bold text-white italic mb-4 leading-none">Soojal’s Fast Food</h3>
          <p className="text-slate-600 text-[9px] uppercase font-bold tracking-[0.4em]">
            Soojal’s Fast Food Makli. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <OrderDashboard 
        cart={cart} 
        isOpen={isDashboardOpen} 
        onToggle={() => setIsDashboardOpen(false)}
        onRemoveItem={handleRemoveFromCart}
        onPlaceOrder={handlePlaceOrder}
      />
      
      <OrderModal 
        isOpen={isOrderModalOpen} 
        onClose={() => setIsOrderModalOpen(false)}
        onSubmit={handleSubmitOrder}
      />

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
};

export default App;
