"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-bg/85 backdrop-blur-md border-b border-brand-accent/50 py-4 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-1.5 font-sans font-bold text-xl tracking-tight text-text-main uppercase">
          <span>EFSUN İREM KAVAL</span>
          <span className="w-2 h-2 rounded-full bg-brand-primary group-hover:scale-125 transition-transform duration-300"></span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-text-muted">
          <a href="#about" className="hover:text-brand-primary transition-colors duration-200">Hakkımda</a>
          <a href="#projects" className="hover:text-brand-primary transition-colors duration-200">Projeler</a>
          <a href="#skills" className="hover:text-brand-primary transition-colors duration-200">Yetenekler</a>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full bg-brand-card border border-brand-accent text-brand-primary hover:bg-brand-primary hover:text-brand-bg transition-colors duration-200"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>
          )}

          <a
            href="mailto:ekaval0705@gmail.com"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-bg bg-brand-primary hover:bg-brand-primary/90 transition-all duration-200 shadow-sm hover:shadow-md glow-on-hover"
          >
            İletişime Geç
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-text-main hover:text-brand-primary transition-colors"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-brand-bg border-b border-brand-accent/50 transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-72 opacity-100 py-6" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-5 px-6 font-medium">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-text-main hover:text-brand-primary transition-colors"
          >
            Hakkımda
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="text-text-main hover:text-brand-primary transition-colors"
          >
            Projeler
          </a>
          <a
            href="#skills"
            onClick={() => setMobileMenuOpen(false)}
            className="text-text-main hover:text-brand-primary transition-colors"
          >
            Yetenekler
          </a>
          
          {mounted && (
            <button
              onClick={() => {
                setTheme(theme === "dark" ? "light" : "dark");
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 text-text-main hover:text-brand-primary transition-colors"
            >
              {theme === "dark" ? "Aydınlık Mod'a Geç" : "Karanlık Mod'a Geç"}
            </button>
          )}

          <a
            href="mailto:ekaval0705@gmail.com"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-bg bg-brand-primary"
          >
            İletişime Geç
          </a>
        </div>
      </div>
    </header>
  );
}
