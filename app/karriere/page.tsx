'use client';

import Link from 'next/link';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion';
import { ArrowRight } from 'lucide-react';

export default function KarrierePage() {
  const jobs = [
    {
      title: 'Facharzt für Innere Medizin / Kardiologie (m/w/d)',
      type: 'Vollzeit / Teilzeit',
      department: 'Kardiologie',
      description: 'Verstärken Sie unser kardiologisches Team. Freuen Sie sich auf modernste Diagnostikgeräte und ein kollegiales Umfeld.',
    },
    {
      title: 'Medizinischer Fachangestellter / MFA (m/w/d)',
      type: 'Vollzeit',
      department: 'Empfang & Assistenz',
      description: 'Sie sind das erste Gesicht unserer Klinik. Übernehmen Sie Verantwortung in der Patientenbetreuung und Praxisorganisation.',
    },
    {
      title: 'Gesundheits- und Krankenpfleger (m/w/d)',
      type: 'Vollzeit / Schichtdienst',
      department: 'Stationäre Pflege',
      description: 'Gewährleisten Sie eine exzellente und empathische pflegerische Versorgung unserer stationären Patienten nach neuesten Standards.',
    }
  ];

  return (
    <main className="pt-32 pb-24 min-h-screen">
      {/* Header */}
      <div className="mb-12 md:mb-16 relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <FadeIn>
            <span className="text-primary font-medium tracking-wider text-sm uppercase mb-4 block">Karriere</span>
            <h1 className="text-4xl md:text-[56px] leading-tight font-bold text-on-surface mb-6 tracking-tight text-balance">
              Werden Sie Teil unseres Teams.
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-on-surface-variant leading-[1.6] max-w-2xl font-light text-balance">
              Arbeiten Sie in einem Umfeld, das exzellente Medizin, modernste Technik und persönliche Wertschätzung vereint. Wir suchen engagierte Talente für die Klinik am Dom.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Benefits */}
      <section className="bg-surface-container-low py-24 border-y border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn className="mb-16 max-w-2xl">
            <h2 className="text-[32px] font-headline font-semibold text-on-surface mb-4">Ihre Vorteile bei uns</h2>
            <p className="text-on-surface-variant text-lg font-light leading-relaxed">Wir legen Wert auf ein Arbeitsklima, in dem Sie sich wohlfühlen und fachlich wie persönlich wachsen können.</p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 text-on-surface">
            <StaggerItem className="relative group rounded-xl h-full transition-transform hover:-translate-y-1 duration-300">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative p-[1.5px] rounded-xl overflow-hidden h-full flex bg-outline-variant/20 shadow-[0_4px_24px_rgba(0,0,0,0.02)] transition-shadow duration-300 group-hover:shadow-lg">
                {/* Moving line (Border Beam) */}
                <div className="absolute top-1/2 left-1/2 w-[250%] h-[250%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_60%,currentColor_85%,white_100%)] text-primary transition-opacity duration-700 pointer-events-none" />
                
                {/* Inner Content */}
                <div className="relative z-10 w-full h-full bg-surface-container-lowest p-8 rounded-[10px] flex flex-col items-start overflow-hidden">
                  <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>devices</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-on-surface">Modernste Ausstattung</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed font-light">
                    Profitieren Sie von unserem High-End-Equipment und digitalen, effizienten medizinischen Prozessen.
                  </p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem className="relative group rounded-xl h-full transition-transform hover:-translate-y-1 duration-300">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative p-[1.5px] rounded-xl overflow-hidden h-full flex bg-outline-variant/20 shadow-[0_4px_24px_rgba(0,0,0,0.02)] transition-shadow duration-300 group-hover:shadow-lg">
                {/* Moving line (Border Beam) */}
                <div className="absolute top-1/2 left-1/2 w-[250%] h-[250%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_60%,currentColor_85%,white_100%)] text-primary transition-opacity duration-700 pointer-events-none" />
                
                {/* Inner Content */}
                <div className="relative z-10 w-full h-full bg-surface-container-lowest p-8 rounded-[10px] flex flex-col items-start overflow-hidden">
                  <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>balance</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-on-surface">Work-Life-Balance</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed font-light">
                    Umfassende familienfreundliche Arbeitszeitmodelle und faire Urlaubsplanung ohne Kompromisse.
                  </p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem className="relative group rounded-xl h-full transition-transform hover:-translate-y-1 duration-300">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative p-[1.5px] rounded-xl overflow-hidden h-full flex bg-outline-variant/20 shadow-[0_4px_24px_rgba(0,0,0,0.02)] transition-shadow duration-300 group-hover:shadow-lg">
                {/* Moving line (Border Beam) */}
                <div className="absolute top-1/2 left-1/2 w-[250%] h-[250%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_60%,currentColor_85%,white_100%)] text-primary transition-opacity duration-700 pointer-events-none" />
                
                {/* Inner Content */}
                <div className="relative z-10 w-full h-full bg-surface-container-lowest p-8 rounded-[10px] flex flex-col items-start overflow-hidden">
                  <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>school</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-on-surface">Fort- & Weiterbildung</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed font-light">
                    Wir fördern Ihre Karriereaktivitäten durch bezahlte Fortbildungstage und ein großzügiges Klinik-Budget.
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn className="mb-12">
            <h2 className="text-[32px] font-headline font-semibold text-on-surface">Offene Stellen</h2>
          </FadeIn>
          <div className="flex flex-col gap-6">
            {jobs.map((job, index) => (
              <FadeIn key={index} delay={index * 0.1} className="group flex flex-col md:flex-row justify-between items-start md:items-center bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="bg-primary/5 border border-primary/20 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                      {job.department}
                    </span>
                    <span className="bg-surface-container text-on-surface-variant text-xs font-medium px-3 py-1 rounded-full">
                      {job.type}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">{job.title}</h3>
                  <p className="text-on-surface-variant font-light leading-[1.6]">
                    {job.description}
                  </p>
                </div>
                <div className="mt-8 md:mt-0 shrink-0">
                  <Link href="/kontakt" className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-[4px] font-medium hover:bg-primary/90 transition-all duration-300 shadow-sm group-hover:shadow-md">
                    Jetzt bewerben
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Initiativbewerbung CTA */}
      <section className="pb-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <FadeIn className="bg-surface-container-lowest border border-outline-variant/20 p-12 md:p-16 rounded-[24px] text-center shadow-sm relative overflow-hidden">
            {/* Decorative BG element */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            
            <div className="w-16 h-16 mx-auto bg-primary/5 rounded-full flex items-center justify-center text-primary mb-8 relative z-10">
              <span className="material-symbols-outlined text-3xl">mark_email_read</span>
            </div>
            <h2 className="text-3xl md:text-[40px] font-headline font-bold text-on-surface mb-6 relative z-10 tracking-tight">
              Nichts Passendes dabei?
            </h2>
            <p className="text-on-surface-variant font-light text-lg mb-10 max-w-xl mx-auto leading-relaxed relative z-10">
              Wir sind immer auf der Suche nach herausragenden Talenten für unser Team. Senden Sie uns gerne Ihre Initiativbewerbung. Wir freuen uns, Sie kennenzulernen.
            </p>
            <Link href="/kontakt" className="inline-block px-8 py-4 rounded-[4px] font-medium text-primary border border-outline-variant/30 hover:bg-surface-container-low active:bg-surface-variant transition-all duration-300 relative z-10">
              Initiativbewerbung senden
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
