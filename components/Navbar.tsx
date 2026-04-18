'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Logo } from './Logo';

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Ärzte', href: '/team' },
    { name: 'Klinik', href: '/ueber-uns' },
    { name: 'Karriere', href: '/karriere' },
    { name: 'Kontakt', href: '/kontakt' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 flex flex-col transition-transform duration-300 ${isScrolled ? '-translate-y-[34px] lg:-translate-y-[32px]' : 'translate-y-0'}`}>
      {/* CX Quick Info Banner */}
      <div className="bg-surface-container-reverse text-on-surface-reverse py-2 px-6 lg:px-8 hidden md:block text-xs font-semibold tracking-wide h-[34px] lg:h-[32px]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-center lg:justify-between items-center gap-2 h-full">
          <div className="flex items-center justify-center gap-6 w-full lg:w-auto">
            <a href="tel:+492211234567" className="flex items-center gap-2 hover:text-[#38bdf8] transition-colors">
              <span className="material-symbols-outlined text-[14px]">call</span>
              +49 (0) 221 - 123 45 67
            </a>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              Mo - Fr: 08:00 - 18:00 Uhr
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-2 text-[#38bdf8]">
            <span className="material-symbols-outlined text-[14px]">emergency</span>
            Notfallsprechstunde ohne Termin ab 08:00 Uhr
          </div>
        </div>
      </div>

      <nav className="w-full bg-surface/90 backdrop-blur-md border-b border-surface-variant/20 shadow-sm relative">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 lg:px-8 h-20">
          <Link href="/" className="z-50 shrink-0">
            <Logo />
          </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className={isActive 
                  ? "text-primary font-semibold border-b-2 border-primary pb-1 font-sans tracking-tight text-sm" 
                  : "text-on-surface-variant hover:text-primary font-sans tracking-tight text-sm font-medium hover:bg-surface-container-low transition-all duration-300 rounded-lg px-2 py-1"}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        
        <div className="hidden lg:block">
          <Link href="/termin" className="inline-block text-center bg-primary text-on-primary px-6 py-2.5 rounded-[4px] font-medium text-sm hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-300">
            Termin vereinbaren
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          aria-label={isMobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
          className="lg:hidden text-primary p-2 z-50 hover:bg-surface-container-low rounded-lg transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-surface/95 backdrop-blur-md border-b border-outline-variant/20 shadow-lg flex flex-col py-6 px-8 gap-4 items-start">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`w-full text-left py-3 border-b border-outline-variant/10 transition-colors ${isActive ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'}`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link 
            href="/termin" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full mt-4 text-center bg-primary text-on-primary px-6 py-3 rounded-[4px] font-medium hover:bg-primary/90 transition-colors shadow-sm"
          >
            Termin vereinbaren
          </Link>
        </div>
      )}
    </nav>
    </header>
  );
}
