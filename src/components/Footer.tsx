export function Footer() {
  return (
    <footer className="border-t border-border-accent text-center py-[60px] px-8 bg-bg-dark mt-auto relative z-20">
      <div className="font-serif text-[24px] uppercase tracking-[2px] text-cream mb-[20px]">
        Aeterna<span className="text-accent-gold">Regalia</span>
      </div>
      <p className="mb-[30px] text-muted text-[11px] uppercase tracking-[1px]">© {new Date().getFullYear()} Premium Graduation Attire. London.</p>
      <div className="w-[40px] h-[1px] bg-border-accent mx-auto mb-[30px]"></div>
      <p className="text-[10px] text-muted/50 max-w-md mx-auto tracking-[1px] uppercase">Integrated with GA4 Analytics & Conversion Tracking Software.</p>
    </footer>
  );
}
