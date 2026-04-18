import { useCallback, useEffect, useState } from 'react';
import { Search, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  navigate: (view: string) => void;
}

export function Header({ navigate }: HeaderProps) {
  const [timeLeft, setTimeLeft] = useState('Loading...');

  const updateTimer = useCallback(() => {
    // Just a mock date for "May 15"
    const currentYear = new Date().getFullYear();
    const dest = new Date(currentYear, 4, 15).getTime(); // May 15
    const now = new Date().getTime();
    const diff = dest - now;

    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      setTimeLeft(`${days}d ${hours}h`);
    } else {
      setTimeLeft('Offer Expired');
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(updateTimer, 1000);
    updateTimer();
    return () => clearInterval(interval);
  }, [updateTimer]);

  return (
    <header className="bg-bg-dark border-b border-border-accent sticky top-0 z-50">
      <div className="bg-[#101216] border-b border-border-accent text-accent-gold text-center py-2 px-6 text-[10px] tracking-[3px] uppercase font-bold">
        Order by May 15 for Guaranteed Graduation Delivery! Time left: <span className="ml-1 text-cream">{timeLeft}</span>
      </div>
      <div className="h-[80px] flex justify-between items-center px-6 md:px-[60px] mx-auto">
        <div 
          className="font-serif text-[24px] uppercase tracking-[2px] cursor-pointer text-cream"
          onClick={() => navigate('home')}
        >
          Aeterna<span className="text-accent-gold">Regalia</span>
        </div>
        <nav className="hidden lg:block">
          <ul className="flex gap-[40px] list-none m-0 p-0 text-[11px] uppercase tracking-[0.15em] text-cream/60">
            <li className="cursor-pointer hover:text-accent-gold transition-colors" onClick={() => navigate('home')}>Home</li>
            <li className="cursor-pointer text-accent-gold transition-colors" onClick={() => navigate('product')}>Shop</li>
            <li className="cursor-pointer hover:text-accent-gold transition-colors">Custom Orders</li>
            <li className="cursor-pointer hover:text-accent-gold transition-colors" onClick={() => navigate('about')}>About Us</li>
            <li className="cursor-pointer hover:text-accent-gold transition-colors" onClick={() => navigate('blog')}>Blog</li>
          </ul>
        </nav>
        <div className="flex items-center gap-6">
          <div className="relative hidden sm:block w-48">
            <input 
              type="text" 
              className="py-1 px-3 w-full border-b border-border-accent bg-transparent outline-none focus:border-accent-gold text-[12px] text-cream transition-colors placeholder:text-muted placeholder:uppercase placeholder:tracking-[1px]" 
              placeholder="Search..." 
            />
            <Search className="w-4 h-4 text-accent-gold absolute right-0 top-1/2 -translate-y-1/2" />
          </div>
          <div 
            className="cursor-pointer text-cream/60 hover:text-accent-gold transition-colors text-[11px] uppercase tracking-[0.15em] flex items-center"
            onClick={() => navigate('checkout')}
          >
            <span>Cart (1)</span>
          </div>
        </div>
      </div>
    </header>
  );
}
