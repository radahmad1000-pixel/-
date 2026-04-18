import { Award, PackageCheck, Truck, RefreshCcw } from 'lucide-react';

interface HomeProps {
  navigate: (view: string) => void;
}

export function Home({ navigate }: HomeProps) {
  return (
    <div className="animate-in fade-in duration-500">
      <main className="flex flex-col lg:flex-row min-h-[calc(100vh-120px)] border-b border-border-accent">
        
        {/* Left Side: Text */}
        <div className="flex-1 flex flex-col justify-center py-[80px] px-8 md:px-[60px] relative border-b lg:border-b-0 lg:border-r border-border-accent">
          <div className="text-[10px] uppercase text-accent-gold tracking-[3px] mb-[20px]">
            Master Tailors • Established Tradition
          </div>
          <h1 className="text-cream text-5xl lg:text-[82px] mb-[40px] font-normal leading-[0.9] font-serif">
            Celebrate Your Achievement<br className="hidden lg:block"/> in Style
          </h1>
          <p className="text-cream/70 text-lg mb-[50px] max-w-[380px] italic font-serif leading-[1.6]">
            Premium quality caps, gowns, and accessories honoring your milestone with attire that lasts a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-[20px] items-start sm:items-center">
            <button 
              className="bg-accent-gold hover:bg-accent-gold-hover text-bg-dark font-bold text-[12px] tracking-[1px] uppercase py-[18px] px-[36px] transition-colors"
              onClick={() => navigate('product')}
            >
              Shop Graduation Attire
            </button>
            <button 
              className="bg-transparent border-b border-accent-gold text-accent-gold hover:text-cream hover:border-cream pb-[10px] uppercase text-[12px] tracking-[1px] transition-colors"
              onClick={() => navigate('product')}
            >
              Customize Your Look
            </button>
          </div>
        </div>

        {/* Right Side: Visual */}
        <div className="flex-1 relative bg-gradient-to-br from-[#101216] to-[#08090B] flex items-center justify-center p-8 overflow-hidden min-h-[500px]">
          <div className="absolute left-[20px] top-1/2 -translate-y-1/2 -rotate-180 [writing-mode:vertical-rl] text-[10px] tracking-[4px] uppercase text-muted/50 hidden sm:block">
            EST. MCMXCIV — QUALITY ASSURED
          </div>
          
          {/* Aesthetic geometric representation of the gown */}
          <div className="w-[340px] h-[520px] bg-[#15171B] rounded-t-[200px] border-b-[20px] border-[#08090B] shadow-[0_50px_100px_rgba(0,0,0,0.5)] relative flex flex-col items-center pt-[40px] z-10 transition-transform duration-700 hover:scale-[1.02]">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Gown Texture" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30 rounded-t-[200px]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 top-[20%] w-[2px] h-[60%] left-1/2 -translate-x-1/2 bg-gradient-to-b from-transparent via-accent-gold to-transparent opacity-30"></div>
            
            <div className="bg-accent-gold text-bg-dark py-[8px] px-[16px] rounded-[100px] text-[10px] font-[800] absolute top-[40px] right-[-20px] rotate-[5deg] uppercase tracking-[1px] shadow-lg">
              BEST SELLER
            </div>
            
            <div className="w-[80%] h-[1px] bg-border-accent mt-[120px] opacity-50"></div>
            <div className="w-[60%] h-[1px] bg-border-accent mt-[20px] opacity-30"></div>
          </div>
        </div>
      </main>

      {/* Stats/Details Footer */}
      <section className="min-h-[120px] grid grid-cols-2 md:grid-cols-4 px-8 md:px-[60px] relative z-20 bg-bg-dark border-b border-border-accent">
        <div className="flex flex-col justify-center border-r border-b md:border-b-0 border-border-accent p-6 md:p-0 md:pl-5">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[2px] text-muted mb-[8px]">
            <Award className="w-3 h-3 text-accent-gold" />
            Trusted By
          </div>
          <div className="font-serif text-[20px] text-cream">100+ Universities</div>
        </div>
        <div className="flex flex-col justify-center border-r border-b md:border-b-0 border-border-accent p-6 md:p-0 md:pl-5">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[2px] text-muted mb-[8px]">
            <PackageCheck className="w-3 h-3 text-accent-gold" />
            Quality
          </div>
          <div className="font-serif text-[20px] text-cream">Premium Fabrics</div>
        </div>
        <div className="flex flex-col justify-center border-r md:border-b-0 border-border-accent p-6 md:p-0 md:pl-5">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[2px] text-muted mb-[8px]">
            <Truck className="w-3 h-3 text-accent-gold" />
            Delivery
          </div>
          <div className="font-serif text-[20px] text-cream">Fast, Secure</div>
        </div>
        <div className="flex flex-col justify-center p-6 md:p-0 md:pl-5">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[2px] text-muted mb-[8px]">
            <RefreshCcw className="w-3 h-3 text-accent-gold" />
            Assurance
          </div>
          <div className="font-serif text-[20px] text-cream">Free Returns</div>
        </div>
      </section>

      {/* Testimonials */}
      <div className="max-w-6xl mx-auto mt-24 px-8 md:px-[60px] mb-24 relative">
        <div className="absolute left-[20px] top-[50%] -translate-y-1/2 -rotate-180 [writing-mode:vertical-rl] text-[10px] tracking-[4px] uppercase text-muted/50 hidden lg:block">
          ALUMNI STORIES
        </div>
        
        <h2 className="text-[40px] font-normal font-serif text-cream mb-16 text-center">What Our Graduates Say</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-[#101216] p-[40px] border border-border-accent shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col justify-center relative">
            <div className="text-6xl text-border-accent font-serif absolute top-[20px] left-[20px] leading-none">"</div>
            <p className="text-cream/80 italic font-serif text-[18px] leading-[1.6] relative z-10 px-6">
              The royal blue matched my school perfectly, and the fabric felt so much more premium than what the bookstore was offering!
            </p>
            <p className="mt-[30px] font-bold text-accent-gold text-[10px] uppercase tracking-[2px] px-6">- Sarah J., Class of 2024</p>
          </div>
          <div className="bg-[#101216] p-[40px] border border-border-accent shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col justify-center relative">
            <div className="text-6xl text-border-accent font-serif absolute top-[20px] left-[20px] leading-none">"</div>
            <p className="text-cream/80 italic font-serif text-[18px] leading-[1.6] relative z-10 px-6">
              I ordered custom embroidery for my stole. It arrived in 4 days and looked phenomenal in my photos.
            </p>
            <p className="mt-[30px] font-bold text-accent-gold text-[10px] uppercase tracking-[2px] px-6">- Marcus T., Class of 2024</p>
          </div>
        </div>
      </div>
    </div>
  );
}
