interface CheckoutProps {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  navigate: (view: string) => void;
}

export function Checkout({ navigate }: CheckoutProps) {
  return (
    <div className="max-w-3xl mx-auto my-[80px] px-8 animate-in fade-in duration-500">
      <div className="bg-[#101216] p-[40px] md:p-[60px] border border-border-accent shadow-[0_30px_60px_rgba(0,0,0,0.5)] relative overflow-hidden">
        
        {/* Geometric aesthetic details */}
        <div className="absolute top-0 right-0 w-[120px] h-[120px] border-b border-l border-border-accent opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-[120px] h-[120px] border-t border-r border-border-accent opacity-30"></div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center mb-[50px] relative z-10">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-border-accent z-0 -translate-y-1/2"></div>
          
          <span className="bg-[#101216] px-4 py-1 z-10 text-accent-gold text-[10px] uppercase tracking-[2px] font-bold border border-accent-gold rounded-full">Cart</span>
          <span className="bg-[#101216] px-4 py-1 z-10 text-accent-gold text-[10px] uppercase tracking-[2px] font-bold border border-accent-gold rounded-full">Details</span>
          <span className="bg-[#101216] px-4 py-1 z-10 text-muted text-[10px] uppercase tracking-[2px] border border-transparent">Shipping</span>
          <span className="bg-[#101216] px-4 py-1 z-10 text-muted text-[10px] uppercase tracking-[2px] border border-transparent">Payment</span>
        </div>
        
        <div className="text-center mb-[40px] relative z-10">
          <div className="text-[10px] uppercase text-accent-gold tracking-[3px] mb-[10px]">Secure Gateway</div>
          <h2 className="text-[40px] font-serif font-normal text-cream">Guest Checkout</h2>
        </div>
        
        <div className="flex flex-col gap-[20px] mb-[40px] relative z-10">
          <div>
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              className="w-full p-4 bg-transparent border border-border-accent outline-none focus:border-accent-gold text-cream text-[11px] uppercase tracking-[1px] placeholder:text-muted transition-colors"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-[20px]">
            <input 
              type="text" 
              placeholder="FIRST NAME" 
              className="flex-1 p-4 bg-transparent border border-border-accent outline-none focus:border-accent-gold text-cream text-[11px] uppercase tracking-[1px] placeholder:text-muted transition-colors"
            />
            <input 
              type="text" 
              placeholder="LAST NAME" 
              className="flex-1 p-4 bg-transparent border border-border-accent outline-none focus:border-accent-gold text-cream text-[11px] uppercase tracking-[1px] placeholder:text-muted transition-colors"
            />
          </div>
          <div>
            <input 
              type="text" 
              placeholder="SHIPPING ADDRESS" 
              className="w-full p-4 bg-transparent border border-border-accent outline-none focus:border-accent-gold text-cream text-[11px] uppercase tracking-[1px] placeholder:text-muted transition-colors"
            />
          </div>
        </div>

        <div className="bg-[#08090B] border border-accent-gold p-[30px] mb-[40px] relative z-10">
          <h4 className="font-serif text-[18px] text-cream mb-[8px]">Wait! Enhance your memories.</h4>
          <label className="flex items-center gap-3 cursor-pointer text-cream/70 text-sm mt-3">
            <input type="checkbox" className="w-4 h-4 accent-accent-gold" />
            <span className="italic font-serif">Add a 2024 Keepsake Tassel for just $9.99</span>
          </label>
        </div>

        <h3 className="text-[11px] uppercase tracking-[2px] text-muted mb-[20px] relative z-10">Payment Method</h3>
        <div className="flex flex-col sm:flex-row gap-[10px] mb-[50px] relative z-10">
          <div className="flex-1 text-center border border-accent-gold bg-accent-gold/10 p-4 cursor-pointer text-accent-gold flex items-center justify-center gap-2 text-[11px] uppercase tracking-[1px] font-bold">
            Credit Card
          </div>
          <div className="flex-1 text-center border border-border-accent hover:border-accent-gold p-4 cursor-pointer text-muted hover:text-cream transition-colors flex items-center justify-center text-[11px] uppercase tracking-[1px]">
            PayPal
          </div>
          <div className="flex-1 text-center border border-border-accent hover:border-accent-gold p-4 cursor-pointer text-muted hover:text-cream transition-colors flex items-center justify-center text-[11px] uppercase tracking-[1px]">
            Affirm
          </div>
        </div>

        <button className="w-full bg-accent-gold hover:bg-accent-gold-hover text-bg-dark font-bold py-[20px] transition-colors text-[12px] uppercase tracking-[2px] relative z-10 shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
          Complete Order ($178.99)
        </button>
      </div>
    </div>
  );
}
