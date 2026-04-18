import { ArrowRight } from 'lucide-react';

export function Blog() {
  return (
    <div className="max-w-6xl mx-auto my-[80px] px-8 animate-in fade-in duration-500 relative">
      <div className="absolute right-[20px] top-[10%] -translate-y-1/2 [writing-mode:vertical-rl] text-[10px] tracking-[4px] uppercase text-muted/50 hidden lg:block">
        EDITORIAL
      </div>

      <div className="text-center mb-[80px]">
        <div className="text-[10px] uppercase text-accent-gold tracking-[3px] mb-[15px]">Journal</div>
        <h1 className="text-5xl md:text-[64px] font-serif font-normal text-cream">Guides & Inspiration</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[40px]">
        
        <div className="group bg-[#101216] border border-border-accent p-[40px] flex flex-col transition-all duration-500 hover:-translate-y-2 hover:border-accent-gold/50 shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
          <div className="text-[10px] uppercase tracking-[2px] text-muted mb-[20px]">FIT & SIZING</div>
          <h3 className="font-serif text-[24px] text-cream mb-[20px] leading-[1.2]">How to Choose the Right Gown Size</h3>
          <p className="text-cream/60 mb-[40px] flex-grow leading-[1.6] italic font-serif">
            Don't let a poorly fitted gown ruin your photos. Learn the exact measurements you need...
          </p>
          <a href="#" className="inline-flex items-center gap-[10px] text-[11px] uppercase tracking-[2px] text-accent-gold group-hover:text-cream transition-colors mt-auto w-fit border-b border-accent-gold pb-[5px]">
            Read Story <ArrowRight className="w-3 h-3" />
          </a>
        </div>

        <div className="group bg-[#101216] border border-border-accent p-[40px] flex flex-col transition-all duration-500 hover:-translate-y-2 hover:border-accent-gold/50 shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
          <div className="text-[10px] uppercase tracking-[2px] text-muted mb-[20px]">PHOTOGRAPHY</div>
          <h3 className="font-serif text-[24px] text-cream mb-[20px] leading-[1.2]">7 Memorable Graduation Photo Ideas</h3>
          <p className="text-cream/60 mb-[40px] flex-grow leading-[1.6] italic font-serif">
            From confetti tosses to architectural campus backdrops, here is how to capture the day...
          </p>
          <a href="#" className="inline-flex items-center gap-[10px] text-[11px] uppercase tracking-[2px] text-accent-gold group-hover:text-cream transition-colors mt-auto w-fit border-b border-accent-gold pb-[5px]">
            Read Story <ArrowRight className="w-3 h-3" />
          </a>
        </div>

        <div className="group bg-[#101216] border border-border-accent p-[40px] flex flex-col transition-all duration-500 hover:-translate-y-2 hover:border-accent-gold/50 shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
          <div className="text-[10px] uppercase tracking-[2px] text-muted mb-[20px]">ACADEMIC DRESS</div>
          <h3 className="font-serif text-[24px] text-cream mb-[20px] leading-[1.2]">The Meaning Behind Hood Colors</h3>
          <p className="text-cream/60 mb-[40px] flex-grow leading-[1.6] italic font-serif">
            Did you know that velvet trim denotes your field of study? Read our definitive guide...
          </p>
          <a href="#" className="inline-flex items-center gap-[10px] text-[11px] uppercase tracking-[2px] text-accent-gold group-hover:text-cream transition-colors mt-auto w-fit border-b border-accent-gold pb-[5px]">
            Read Story <ArrowRight className="w-3 h-3" />
          </a>
        </div>
        
      </div>
    </div>
  );
}
