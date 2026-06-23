"use client";

export default function Content() {
  const projects = [
    {
      title: "Akıllı Optik & QR Gözlük Deneyimi",
      description: "Kullanıcıların optik mağazalarda sıra beklemeden, QR kod veya sanal arayüz üzerinden gözlük çerçevelerini eş zamanlı deneyimleyerek zaman kazanmasını sağlayan yenilikçi bir platform konsepti.",
      tags: ["UI/UX", "Mobil Entegrasyon", "Optik Çözümler"],
      link: "#"
    },
    {
      title: "Kişisel Portfolyo Sitesi",
      description: "Antigravity staj süreci kapsamında HTML, Tailwind CSS ve Next.js mimarisi kullanılarak geliştirilen, tamamen responsive kişisel portfolyo projesi.",
      tags: ["Next.js", "Tailwind CSS", "React"],
      link: "#"
    },
    {
      title: "Giriş Seviyesi Web Sitesi",
      description: "Frontend geliştirme temellerini pekiştirmek amacıyla yapılandırılmış, temiz kod mimarisine ve semantik HTML kurallarına uygun olarak geliştirilen web arayüzü.",
      tags: ["HTML5", "CSS3", "Responsive"],
      link: "#"
    }
  ];

  const skills = [
    { name: "HTML5 & CSS3", level: 90 },
    { name: "Tailwind CSS", level: 85 },
    { name: "SQL Veritabanı Yönetimi", level: 80 },
    { name: "Python", level: 75 },
    { name: "C# (.NET Temelleri)", level: 65 },
    { name: "UI/UX & Grafik Tasarım", level: 85 }
  ];

  return (
    <div className="w-full">
      {/* ABOUT SECTION */}
      <section id="about" className="py-20 relative scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Image / Card side */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-64 h-80 rounded-2xl bg-brand-card border border-brand-accent p-6 flex flex-col justify-end shadow-md overflow-hidden">
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-brand-accent/50 flex items-center justify-center text-brand-primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="space-y-2 z-10">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-brand-primary font-bold">Felsefem</span>
                  <h3 className="text-xl font-bold text-text-main">Detaylardaki Şıklık</h3>
                  <p className="text-xs text-text-muted">Gereksiz karmaşadan uzak, temiz kod mimarisiyle örülmüş ve estetik detaylarla güçlendirilmiş dijital çözümler üretiyorum.</p>
                </div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-brand-accent/30 -z-0"></div>
              </div>
            </div>

            {/* About text side */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-black text-text-main flex items-center gap-2">
                Hakkımda
                <span className="w-12 h-[3px] bg-brand-primary rounded-full"></span>
              </h2>
              <p className="text-text-muted leading-relaxed">
                Merhaba, ben <strong>Efsun İrem Kaval</strong>. Antalya Bilim Üniversitesi Bilgisayar Programcılığı öğrencisiyim. Teknoloji dünyasının hızına ve üretkenliğine ortak olmak adına kendimi yazılım geliştirme alanında sürekli olarak geliştirmeye çalışıyorum.
              </p>
              <p className="text-text-muted leading-relaxed">
                Eğitim sürecim boyunca SQL veritabanı yönetimi, Python ve C# dillerinin mantıksal yapılarına odaklandım. Şu sıralar ise frontend teknolojilerine yoğunlaşarak modern web arayüzleri, kullanıcı deneyimi (UI/UX) tasarımı ve Next.js framework'ü üzerinde pratik çalışmalar yapıyorum. Farklı sektörlerdeki gözlem yeteneğimi yazılım çözümlerine dönüştürmeyi hedefliyorum.
              </p>

              {/* İstatistik Alanı */}
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-brand-accent/40">
                <div>
                  <h4 className="text-3xl font-extrabold text-brand-primary">3.53</h4>
                  <p className="text-xs text-text-muted uppercase tracking-wider font-semibold">Akademik GPA</p>
                </div>
                <div>
                  <h4 className="text-3xl font-extrabold text-brand-primary">Teknoloji</h4>
                  <p className="text-xs text-text-muted uppercase tracking-wider font-semibold">Odaklı Vizyon</p>
                </div>
                <div>
                  <h4 className="text-3xl font-extrabold text-brand-primary">Aktif</h4>
                  <p className="text-xs text-text-muted uppercase tracking-wider font-semibold">Staj Süreci</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-20 bg-brand-card/30 border-y border-brand-accent/30 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-primary font-bold">Portfolyo</span>
            <h2 className="text-3xl font-black text-text-main">Çalışmalarım & Projelerim</h2>
            <div className="w-16 h-1 bg-brand-primary rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative flex flex-col justify-between p-6 rounded-2xl bg-brand-card border border-brand-accent/60 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                    <div className="flex gap-2">
                      {project.tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-bg text-text-muted border border-brand-accent/40">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-text-main group-hover:text-brand-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-text-muted leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-accent/30 flex justify-between items-center">
                  <span className="text-xs font-mono text-text-muted">{project.tags.join(" • ")}</span>
                  <a
                    href={project.link}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-bg border border-brand-accent/60 text-brand-primary hover:bg-brand-primary hover:text-brand-bg transition-colors duration-200"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-20 scroll-mt-20 mb-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-brand-primary font-bold">Yetkinlikler</span>
              <h2 className="text-3xl font-black text-text-main leading-tight">
                Teknoloji Yığınım & <br />Uzmanlık Alanlarım
              </h2>
              <div className="w-16 h-1 bg-brand-primary rounded-full"></div>
              <p className="text-text-muted leading-relaxed">
                Yazılım geliştirme süreçlerinde ve arayüz tasarım aşamalarında kullandığım temel diller, araçlar ve kütüphaneler. Kod temizliğine ve işlevselliğe özen gösteriyorum.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="p-5 rounded-xl bg-brand-card/50 border border-brand-accent/30 space-y-3">
                  <div className="flex justify-between items-center font-semibold text-sm">
                    <span className="text-text-main">{skill.name}</span>
                    <span className="text-brand-primary">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-brand-accent/50 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-primary transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
