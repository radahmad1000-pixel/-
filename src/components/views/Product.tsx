import { ShieldCheck, Clock } from 'lucide-react';

interface ProductProps {
  navigate: (view: string) => void;
}

export function Product({ navigate }: ProductProps) {
  return (
    <div className="max-w-6xl mx-auto my-[80px] px-8 md:px-[60px] animate-in fade-in duration-500 relative">
      <div className="absolute left-[20px] top-[20%] -translate-y-1/2 -rotate-180 [writing-mode:vertical-rl] text-[10px] tracking-[4px] uppercase text-muted/50 hidden lg:block">
        PREMIUM ATTIRE
      </div>
      
      <div className="flex flex-col md:flex-row gap-16">
        {/* Product Visual */}
        <div className="flex-1 bg-gradient-to-br from-[#101216] to-[#08090B] p-10 border border-border-accent flex items-center justify-center relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(197,160,89,0.05))] pointer-events-none"></div>
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Premium Master's Gown" 
            className="w-full max-w-sm transition-transform hover:scale-105 duration-700 relative z-10"
            referrerPolicy="no-referrer"
          />
        </div>
        
        {/* Product Details */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="text-[10px] uppercase text-accent-gold tracking-[3px] mb-[15px]">Classic Edition</div>
          <h2 className="text-4xl md:text-[50px] font-serif font-normal text-cream mb-[20px] leading-[1]">Premium Master's Gown & Cap Set</h2>
          <div className="text-[28px] font-serif text-cream mb-[30px] border-b border-border-accent inline-block self-start pb-2">$149.00</div>
          
          <p className="text-cream/70 mb-[40px] italic font-serif text-[16px] leading-[1.6]">
            Designed with elegant matte-finish fabric and tailored fluting. Includes cap and degree-colored tassel.
          </p>
          
          <div className="flex flex-col gap-[25px] mb-[40px]">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[2px] text-muted">Select University / Colors</label>
              <select className="w-full p-4 bg-transparent border-b border-border-accent outline-none focus:border-accent-gold text-cream text-sm cursor-pointer appearance-none transition-colors">
                <option className="bg-[#101216]">Standard Black / Gold Tassel</option>
                <option className="bg-[#101216]">Royal Blue / White Tassel</option>
                <option className="bg-[#101216]">Crimson / Gold Tassel</option>
                <option className="bg-[#101216]">Forest Green / White Tassel</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase tracking-[2px] text-muted">Size Guide (Height)</label>
                <button className="text-[10px] text-accent-gold uppercase tracking-[1px] hover:text-cream transition-colors">View Chart</button>
              </div>
              <select className="w-full p-4 bg-transparent border-b border-border-accent outline-none focus:border-accent-gold text-cream text-sm cursor-pointer appearance-none transition-colors">
                <option className="bg-[#101216]">5'0" - 5'2"</option>
                <option className="bg-[#101216]">5'3" - 5'5"</option>
                <option className="bg-[#101216]">5'6" - 5'8"</option>
                <option className="bg-[#101216]">5'9" - 5'11"</option>
                <option className="bg-[#101216]">6'0" - 6'2"</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[2px] text-muted">Add Custom Embroidery (+$15)</label>
              <input 
                type="text" 
                placeholder="e.g., Class of 2024" 
                className="w-full p-4 bg-transparent border border-border-accent outline-none focus:border-accent-gold text-cream text-sm placeholder:text-muted transition-colors mt-2"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button 
              className="w-full bg-accent-gold hover:bg-accent-gold-hover text-bg-dark font-bold py-[18px] transition-colors text-[12px] uppercase tracking-[1px]"
              onClick={() => navigate('checkout')}
            >
              Add to Cart
            </button>
            <button 
              className="w-full bg-transparent border border-accent-gold text-accent-gold hover:text-cream hover:border-cream font-bold py-[18px] transition-colors text-[12px] uppercase tracking-[1px]"
              onClick={() => navigate('checkout')}
            >
              Buy Now with ShopPay
            </button>
          </div>

          <div className="border border-border-accent p-[25px] mt-[40px] bg-[#101216]">
            <h4 className="font-serif text-[18px] text-cream mb-[15px]">Frequently Bought Together</h4>
            <label className="flex items-center gap-3 cursor-pointer text-cream/80 text-sm">
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-accent-gold" />
              <span>Add a Gold "Stole of Gratitude" (+$29.99)</span>
            </label>
          </div>
          
          <div className="flex gap-8 mt-[30px] text-[11px] text-muted uppercase tracking-[1.5px]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent-gold" />
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent-gold" />
              <span>Ships in 24 Hrs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
