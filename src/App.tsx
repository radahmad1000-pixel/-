import { useState } from 'react';
import { Phone } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Popup } from './components/Popup';
import { Home } from './components/views/Home';
import { Product } from './components/views/Product';
import { Checkout } from './components/views/Checkout';
import { About } from './components/views/About';
import { Blog } from './components/views/Blog';

type View = 'home' | 'product' | 'checkout' | 'about' | 'blog';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');

  const navigate = (view: string) => {
    setCurrentView(view as View);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Popup />
      <Header navigate={navigate} />

      <main className="flex-grow flex flex-col">
        {currentView === 'home' && <Home navigate={navigate} />}
        {currentView === 'product' && <Product navigate={navigate} />}
        {currentView === 'checkout' && <Checkout navigate={navigate} />}
        {currentView === 'about' && <About />}
        {currentView === 'blog' && <Blog />}
      </main>

      <Footer />

      {/* Tap to Call Mobile */}
      <a 
        href="tel:+18005550199" 
        className="md:hidden fixed bottom-[20px] right-[20px] bg-accent-gold text-bg-dark w-[60px] h-[60px] rounded-full flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-50 hover:bg-accent-gold-hover transition-colors border border-border-accent"
        aria-label="Call Us"
      >
        <Phone className="w-6 h-6 fill-current" />
      </a>
    </div>
  );
}
