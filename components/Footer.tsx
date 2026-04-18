import Link from 'next/link';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="w-full mt-auto border-t border-outline-variant/20 bg-surface-container-lowest">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 select-none md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Intro */}
          <div className="lg:col-span-4 flex flex-col gap-6 pr-0 md:pr-8">
            <Link href="/">
              <Logo />
            </Link>
            <p className="text-sm leading-[1.6] text-on-surface-variant max-w-sm font-light">
              Ihre Premium-Klinik für Kardiologie, Orthopädie und Neurologie im Herzen von Köln. Exzellente Medizin trifft auf erstklassige, persönliche Betreuung.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant bg-surface px-3 py-1.5 rounded-full border border-outline-variant/30 shadow-sm cursor-default">
                <span className="material-symbols-outlined text-[16px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                ISO 9001 Zertifiziert
              </div>
            </div>
          </div>

          {/* Column 2: Fachbereiche */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h4 className="text-sm font-semibold text-on-surface tracking-widest uppercase">Fachbereiche</h4>
            <div className="flex flex-col gap-3">
              <Link href="/leistungen" className="text-sm text-on-surface-variant hover:text-primary transition-colors w-fit font-light">Kardiologie</Link>
              <Link href="/leistungen" className="text-sm text-on-surface-variant hover:text-primary transition-colors w-fit font-light">Orthopädie</Link>
              <Link href="/leistungen" className="text-sm text-on-surface-variant hover:text-primary transition-colors w-fit font-light">Neurologie</Link>
              <Link href="/leistungen" className="text-sm text-on-surface-variant hover:text-primary transition-colors w-fit font-light">Allgemeinmedizin</Link>
            </div>
          </div>

          {/* Column 3: Patienten */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h4 className="text-sm font-semibold text-on-surface tracking-widest uppercase">Klinik</h4>
            <div className="flex flex-col gap-3">
              <Link href="/termin" className="text-sm text-on-surface-variant hover:text-primary transition-colors w-fit font-light">Termin buchen</Link>
              <Link href="/team" className="text-sm text-on-surface-variant hover:text-primary transition-colors w-fit font-light">Unsere Ärzte</Link>
              <Link href="/ueber-uns" className="text-sm text-on-surface-variant hover:text-primary transition-colors w-fit font-light">Über uns</Link>
              <Link href="/karriere" className="text-sm text-on-surface-variant hover:text-primary transition-colors w-fit font-light">Karriere</Link>
              <Link href="/kontakt" className="text-sm text-on-surface-variant hover:text-primary transition-colors w-fit font-light">Anfahrt & Kontakt</Link>
            </div>
          </div>

          {/* Column 4: Kontakt */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h4 className="text-sm font-semibold text-on-surface tracking-widest uppercase">Kontakt</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 text-sm text-on-surface-variant font-light group cursor-pointer w-fit">
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0 group-hover:scale-110 transition-transform duration-300">location_on</span>
                <span className="group-hover:text-primary transition-colors">Domkloster 4<br />50667 Köln</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-on-surface-variant font-light">
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0">call</span>
                <a href="tel:+492211234567" className="hover:text-primary transition-colors">+49 221 123 4567</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-on-surface-variant font-light">
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0">mail</span>
                <a href="mailto:info@klinikamdom.de" className="hover:text-primary transition-colors">info@klinikamdom.de</a>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-outline-variant/20 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-on-surface-variant font-light">
            © {new Date().getFullYear()} Klinik am Dom. Alle Rechte vorbehalten.
          </div>
          <div className="flex gap-6">
            <Link className="text-xs text-on-surface-variant hover:text-primary transition-colors font-light" href="/impressum">Impressum</Link>
            <Link className="text-xs text-on-surface-variant hover:text-primary transition-colors font-light" href="/datenschutz">Datenschutz</Link>
            <Link className="text-xs text-on-surface-variant hover:text-primary transition-colors font-light" href="/agb">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
