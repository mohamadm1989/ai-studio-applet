'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Calendar, GraduationCap, Award, FlaskConical, Medal } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion';

export default function TeamPage() {
  const doctors = [
    {
      role: 'Chefarzt Kardiologie',
      name: 'Prof. Dr. med. Stefan Müller',
      description: 'Spezialisiert auf interventionelle Kardiologie und minimalinvasive Herzklappenchirurgie. Über 20 Jahre Erfahrung an führenden Universitätskliniken.',
      image: '/images/doc-mueller.jpg',
      bullets: [
        { icon: GraduationCap, text: 'Studium Universität Heidelberg' },
        { icon: Award, text: 'Fellow of the European Society of Cardiology' }
      ]
    },
    {
      role: 'Leitende Oberärztin Neurologie',
      name: 'Dr. med. Anna Schmidt',
      description: 'Expertin für neurodegenerative Erkrankungen und moderne Schlaganfalltherapie. Fokus auf personalisierte Diagnostik und ganzheitliche Behandlungsansätze.',
      image: '/images/doc-schmidt.jpg',
      bullets: [
        { icon: GraduationCap, text: 'Studium Charité Berlin' },
        { icon: FlaskConical, text: 'Forschungspreis Deutsche Gesellschaft für Neurologie' }
      ]
    },
    {
      role: 'Facharzt Orthopädie',
      name: 'Dr. med. Lukas Weber',
      description: 'Spezialgebiet Endoprothetik und Gelenkchirurgie. Minimalinvasive Verfahren für eine schnelle Rehabilitation und Wiedererlangung der Mobilität.',
      image: '/images/doc-lukas-weber.jpg',
      bullets: [
        { icon: GraduationCap, text: 'Studium LMU München' },
        { icon: Medal, text: 'Zertifizierter Sportmediziner (DGSP)' }
      ]
    }
  ];

  return (
    <main className="pt-32 pb-24 min-h-screen">
      <div className="mb-12 md:mb-16 relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <FadeIn>
            <span className="text-primary font-medium tracking-wider text-sm uppercase mb-4 block">Ärzte Team</span>
            <h1 className="text-4xl md:text-[56px] leading-tight font-bold text-on-surface mb-6 tracking-tight text-balance">
              Lernen Sie unser erfahrenes Ärzte-Team kennen.
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-on-surface-variant leading-[1.6] max-w-2xl font-light text-balance">
              Höchste medizinische Expertise trifft auf persönliche Zuwendung. Unser Team aus renommierten Fachärzten steht für Spitzenmedizin in der Kardiologie, Orthopädie und Neurologie.
            </p>
          </FadeIn>
        </div>
      </div>

      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer delayChildren={0.3} staggerChildren={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {doctors.map((doc, idx) => (
              <StaggerItem key={idx} className={`group relative bg-surface-container-lowest rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                <div className="aspect-[3/4] overflow-hidden relative">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-surface-container-lowest/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8 z-10 pointer-events-none">
                    <Link href="/termin" className="bg-primary hover:bg-primary-container text-on-primary font-medium text-sm px-6 py-3 rounded-md transition-all duration-500 translate-y-4 group-hover:translate-y-0 shadow-lg flex items-center gap-2 pointer-events-auto">
                      <Calendar className="w-5 h-5" />
                      Termin vereinbaren
                    </Link>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow relative z-20 bg-surface-container-lowest">
                  <span className="text-primary font-semibold text-sm mb-2 tracking-wide uppercase">{doc.role}</span>
                  <h2 className="text-2xl font-bold text-on-surface mb-4">{doc.name}</h2>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6 font-light">
                    {doc.description}
                  </p>
                  <div className="mt-auto pt-6 border-t border-surface-variant/50">
                    <ul className="text-xs text-on-surface-variant space-y-3 font-light">
                      {doc.bullets.map((bullet, bIdx) => {
                        const Icon = bullet.icon;
                        return (
                          <li key={bIdx} className="flex items-center gap-3">
                            <Icon className="w-4 h-4 text-primary opacity-80" />
                            {bullet.text}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </main>
  );
}
