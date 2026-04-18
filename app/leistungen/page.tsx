'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HeartPulse, Bone, Stethoscope, Activity, Scan, Brain, ArrowRight } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion';
import { AnimatePresence } from 'motion/react';

const servicesData = [
  { id: 1, category: 'Kardiologie', title: 'Kardiologie', icon: HeartPulse, desc: 'Umfassende Diagnostik und Therapie von Herz-Kreislauf-Erkrankungen mit modernster Medizintechnik.' },
  { id: 2, category: 'Orthopädie', title: 'Orthopädie', icon: Bone, desc: 'Spezialisierte Behandlung des Stütz- und Bewegungsapparates, von konservativ bis minimalinvasiv.' },
  { id: 3, category: 'Dermatologie', title: 'Dermatologie', icon: Activity, desc: 'Diagnostik und Behandlung von Hauterkrankungen sowie ästhetische Dermatologie.' },
  { id: 4, category: 'Radiologie', title: 'Radiologie', icon: Scan, desc: 'Präzise bildgebende Verfahren (MRT, CT, Röntgen) als Grundlage für Ihre Therapie.' },
  { id: 5, category: 'Innere Medizin', title: 'Innere Medizin', icon: Stethoscope, desc: 'Ganzheitliche Behandlung komplexer internistischer Krankheitsbilder mit modernsten Methoden.' },
  { id: 6, category: 'Neurologie', title: 'Neurologie', icon: Brain, desc: 'Fachkompetente Diagnostik und Therapie von Erkrankungen des Nervensystems.' },
];

export default function LeistungenPage() {
  const [activeCategory, setActiveCategory] = useState('Alle Leistungen');
  const categories = ['Alle Leistungen', 'Kardiologie', 'Orthopädie', 'Dermatologie', 'Radiologie', 'Innere Medizin'];

  const filteredServices = activeCategory === 'Alle Leistungen'
    ? servicesData
    : servicesData.filter(s => s.category === activeCategory);

  return (
    <main className="pt-[140px] pb-24 min-h-screen">
      <section className="mb-12 md:mb-16 relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <FadeIn>
            <span className="text-primary font-medium tracking-wider text-sm uppercase mb-4 block">Unsere Expertise</span>
            <h1 className="text-4xl md:text-[56px] leading-tight font-bold text-on-surface mb-6 tracking-tight text-balance">
              Medizinische Exzellenz in jedem Fachbereich.
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-on-surface-variant leading-[1.6] max-w-2xl font-light">
              Wir bieten Ihnen eine umfassende, interdisziplinäre Betreuung auf höchstem Niveau. Entdecken Sie unser breites Spektrum an spezialisierten Leistungen.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filters / Categories */}
      <section className="mb-12 sticky top-20 z-40 bg-background/90 backdrop-blur-sm py-4 border-b border-surface-variant/50 max-w-7xl mx-auto px-6 lg:px-8">
        <StaggerContainer delayChildren={0.3} staggerChildren={0.05} className="flex flex-wrap gap-4">
          {categories.map((cat) => (
            <StaggerItem key={cat}>
              <button
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-[4px] text-sm font-medium transition-all duration-300 ${activeCategory === cat
                  ? 'bg-primary text-on-primary shadow-[0_4px_16px_rgba(0,93,172,0.2)] scale-[1.05]'
                  : 'bg-surface-container-lowest text-on-surface-variant ghost-border hover:bg-surface-container-low active:scale-95'
                  }`}
              >
                {cat}
              </button>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          <StaggerContainer
            key={activeCategory}
            delayChildren={0.1}
            staggerChildren={0.05}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.id} className="relative group rounded-xl h-full transition-transform hover:-translate-y-1 duration-500">
                  <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="relative p-[1.5px] rounded-xl overflow-hidden h-full flex bg-outline-variant/10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] transition-shadow duration-300 group-hover:shadow-lg">
                    <div className="absolute top-1/2 left-1/2 w-[250%] h-[250%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_60%,currentColor_85%,white_100%)] text-primary transition-opacity duration-700 pointer-events-none" />

                    <div className="relative z-10 w-full h-full bg-surface-container-lowest p-8 rounded-[10px] flex flex-col items-start overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 transition-colors duration-500 group-hover:bg-primary/10"></div>
                      <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                        <Icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold text-on-surface mb-4">{service.title}</h3>
                      <p className="text-on-surface-variant leading-relaxed mb-8 flex-grow font-light">
                        {service.desc}
                      </p>
                      <Link href="/termin" className="inline-flex items-center text-primary font-medium group-hover:text-primary/80 transition-colors mt-auto">
                        Mehr erfahren <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </AnimatePresence>
      </div>

      <section className="mt-24 mb-12 max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn className="bg-surface-container-low rounded-2xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent z-0"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl font-bold text-on-surface mb-4">Sie benötigen eine individuelle Beratung?</h2>
            <p className="text-on-surface-variant text-lg font-light">Vereinbaren Sie einen Termin mit unseren Spezialisten. Wir nehmen uns Zeit für Ihre Gesundheit.</p>
          </div>
          <div className="relative z-10 flex-shrink-0">
            <Link href="/termin" className="inline-block bg-gradient-to-r from-primary to-primary-container text-on-primary font-sans text-lg font-medium px-8 py-4 rounded-md hover:scale-[1.03] active:scale-95 transition-all duration-300 shadow-[0_8px_32px_rgba(0,93,172,0.2)]">
              Termin vereinbaren
            </Link>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
