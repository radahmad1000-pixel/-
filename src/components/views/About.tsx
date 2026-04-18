export function About() {
  return (
    <div className="max-w-4xl mx-auto my-[80px] px-8 text-center animate-in fade-in duration-500">
      <div className="text-[10px] uppercase text-accent-gold tracking-[3px] mb-[20px]">Heritage & Craft</div>
      <h1 className="text-5xl md:text-[64px] font-serif font-normal text-cream mb-[60px] leading-[1]">Our Story</h1>
      
      <div className="relative mb-[60px]">
        <img 
          src="https://images.unsplash.com/photo-1627556592933-ffe99c1c9dd0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
          alt="Craftsmanship" 
          className="w-full mix-blend-luminosity border border-border-accent opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_70%,#08090B_100%)] pointer-events-none"></div>
      </div>

      <p className="text-[28px] md:text-[36px] font-serif italic text-accent-gold mb-[50px] leading-[1.4] max-w-3xl mx-auto">
        "Our mission is to honor your milestone with attire that lasts a lifetime."
      </p>
      
      <div className="w-[1px] h-[50px] bg-accent-gold mx-auto mb-[50px] opacity-30"></div>

      <p className="text-[16px] text-cream/70 leading-[1.8] font-sans max-w-2xl mx-auto tracking-[0.5px]">
        Founded by alumni who were tired of ill-fitting, disposable graduation gowns, Aeterna Regalia partners directly with over 100 leading universities. We employ master tailors to create heirloom-quality regalia using sustainable, premium fabrics.
      </p>
    </div>
  );
}
