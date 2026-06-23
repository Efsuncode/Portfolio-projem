"use client";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Decorative Warm Background Shapes */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-brand-card/60 blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-brand-accent/40 blur-3xl -z-10"></div>
      
      {/* Floating Accent Sphere */}
      <div className="absolute top-1/3 right-1/4 w-4 h-4 rounded-full bg-brand-primary/30 animate-pulse hidden md:block"></div>
      <div className="absolute bottom-1/3 left-1/4 w-3 h-3 rounded-full bg-brand-accent animate-bounce hidden md:block"></div>

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Area */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand-card border border-brand-accent text-brand-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-ping"></span>
            Geliştirici & Tasarımcı
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-text-main leading-[1.1]">
            Kullanıcı Odaklı <br />
            <span className="relative inline-block text-brand-primary">
              Dijital Deneyimler
              <span className="absolute bottom-1 left-0 w-full h-[6px] bg-brand-accent/60 -z-10"></span>
            </span>{" "}
            Üretiyorum
          </h1>
          
          <p className="text-base md:text-lg text-text-muted max-w-xl font-normal leading-relaxed">
            Merhaba, ben Efsun. Modern web teknolojileri kullanarak estetik, hızlı ve kullanıcı dostu web uygulamaları geliştiriyorum. Fikirlerinizi gerçeğe dönüştürmek için buradayım.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide text-brand-bg bg-brand-primary hover:bg-brand-primary/95 transition-all duration-200 shadow-lg glow-on-hover text-center"
            >
              Projelerimi İncele
            </a>
            <a
              href="mailto:ekaval0705@gmail.com"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide text-text-main bg-brand-card hover:bg-brand-accent/50 border border-brand-accent transition-all duration-200 text-center"
            >
              Bana Ulaşın
            </a>
          </div>
        </div>

        {/* Visual Element Area */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Outline Card Frame */}
            <div className="absolute inset-0 rounded-2xl border-2 border-brand-accent translate-x-4 translate-y-4"></div>
            
            {/* Colored Card Container */}
            <div className="absolute inset-0 rounded-2xl bg-brand-card border border-brand-accent/60 p-6 flex flex-col justify-between shadow-xl backdrop-blur-sm transition-transform hover:-translate-y-1 hover:translate-x-1 duration-300">
              
              {/* Card Top Details */}
              <div className="flex justify-between items-start">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-brand-primary/80"></span>
                  <span className="w-3 h-3 rounded-full bg-brand-accent"></span>
                  <span className="w-3 h-3 rounded-full bg-brand-accent/50"></span>
                </div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-text-muted bg-brand-bg px-2 py-0.5 rounded border border-brand-accent/30">
                  status: active
                </span>
              </div>
              
              {/* Central Code Graphic */}
              <div className="my-auto font-mono text-xs md:text-sm text-text-muted/90 bg-brand-bg/50 p-4 rounded-lg border border-brand-accent/25 space-y-1.5">
                <p className="text-brand-primary"><span className="text-text-muted">const</span> developer = &#123;</p>
                <p className="pl-4">name: <span className="text-brand-primary">"Efsun İrem Kaval"</span>,</p>
                <p className="pl-4">skills: [<span className="text-brand-primary">"Next.js"</span>, <span className="text-brand-primary">"Tailwind"</span>],</p>
                <p className="pl-4">passionate: <span className="text-brand-primary">true</span></p>
                <p>&#125;;</p>
              </div>

              {/* Bottom tag */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center text-brand-bg font-black text-sm">
                  E
                </div>
                <div>
                  <h4 className="font-bold text-sm text-text-main">Efsun İrem Kaval</h4>
                  <p className="text-xs text-text-muted">Istanbul, TR</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
