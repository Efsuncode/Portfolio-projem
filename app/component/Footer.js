"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-brand-accent/50 py-16 mt-auto">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-10">
        
        {/* Large Email Contact */}
        <div className="text-center space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-text-muted font-bold">İletişime Geçin</p>
          <a href="mailto:ekaval0705@gmail.com" className="block text-3xl md:text-5xl font-black text-brand-primary hover:text-brand-primary/80 transition-colors">
            ekaval0705@gmail.com
          </a>
        </div>

        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-brand-accent/30">
          {/* Logo/Branding */}
          <div className="flex items-center gap-1.5 font-sans font-bold text-sm tracking-tight text-text-main uppercase">
            <span>EFSUN İREM KAVAL</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
          </div>

          {/* Copy */}
          <p className="text-xs text-text-muted text-center">
            &copy; {currentYear} Efsun İrem Kaval. Tüm hakları saklıdır.
          </p>

          {/* Small Navigation / Back to top */}
          <div className="flex gap-6 text-xs text-text-muted">
            <a href="#" className="hover:text-brand-primary transition-colors">Yukarı Çık</a>
            <a href="#about" className="hover:text-brand-primary transition-colors">Hakkımda</a>
            <a href="#projects" className="hover:text-brand-primary transition-colors">Projeler</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
