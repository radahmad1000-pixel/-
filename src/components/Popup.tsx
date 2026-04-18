import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export function Popup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-bg-dark/90 z-[2000] flex justify-center items-center p-4 backdrop-blur-md">
      <div className="bg-[#101216] border border-accent-gold/40 p-[50px] text-center max-w-md w-full relative shadow-[0_50px_100px_rgba(0,0,0,0.8)] animate-in zoom-in-95 duration-500">
        <button 
          className="absolute top-[20px] right-[20px] text-muted hover:text-accent-gold transition-colors"
          onClick={() => setIsOpen(false)}
        >
          <X className="w-6 h-6" />
        </button>
        <div className="text-[10px] uppercase text-accent-gold tracking-[3px] mb-[15px]">Exclusive Offer</div>
        <h2 className="text-[32px] mb-[15px] font-normal font-serif text-cream leading-[1.1]">Get 10% Off Your First Order</h2>
        <p className="text-cream/60 mb-[40px] text-[14px] italic font-serif leading-[1.5]">Sign up for our curations and exclusive graduation insights.</p>
        <input 
          type="email" 
          placeholder="ENTER YOUR EMAIL" 
          className="w-full p-[15px] bg-transparent border-b border-border-accent mb-[30px] outline-none focus:border-accent-gold text-cream text-[11px] uppercase tracking-[1px] placeholder:text-muted transition-colors"
        />
        <button 
          className="w-full bg-accent-gold hover:bg-accent-gold-hover text-bg-dark font-bold py-[18px] transition-colors text-[12px] uppercase tracking-[2px]"
          onClick={() => setIsOpen(false)}
        >
          Claim Offer
        </button>
      </div>
    </div>
  );
}
