import { FadeIn, ImageReveal, StaggerContainer, StaggerItem } from '@/components/motion';
import Image from 'next/image';
import Link from 'next/link';

export default function UeberUns() {
  return (
    <main className="pt-32">
      {/* Hero Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10 rounded-l-full blur-3xl opacity-50"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <FadeIn>
                <span className="inline-block py-1 px-4 rounded-full bg-secondary-container text-on-secondary-container text-sm font-medium tracking-wide">
                  Unsere Philosophie
                </span>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h1 className="font-headline text-5xl md:text-[3.5rem] leading-[1.1] font-light tracking-tight text-on-surface">
                  Der Mensch im <span className="font-semibold text-primary underline decoration-primary/20 underline-offset-8">Mittelpunkt</span> unserer Medizin.
                </h1>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="font-body text-xl leading-[1.6] text-on-surface-variant max-w-xl border-l-4 border-primary pl-6 py-2 italic bg-surface-container-lowest/50 rounded-r-lg">
                  "Wahre Spitzenmedizin beginnt dort, wo Technologie auf tiefes menschliches Verständnis trifft. Wir behandeln nicht nur Symptome, sondern Menschen in ihrer Gesamtheit."
                </p>
              </FadeIn>
              <FadeIn delay={0.3} className="flex items-center gap-4 pt-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden shadow-md ring-2 ring-primary/10">
                  <Image
                    alt="Prof. Dr. med. H. Weber"
                    fill
                    className="object-cover"
                    src="/images/doc-weber.jpg"
                  />
                </div>
                <div>
                  <p className="font-semibold text-on-surface">Prof. Dr. med. H. Weber</p>
                  <p className="text-sm text-on-surface-variant font-medium">Ärztlicher Direktor</p>
                </div>
              </FadeIn>
            </div>
            <div className="relative">
              <ImageReveal delay={0.4} className="h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl relative">
                <Image
                  alt="Modern clinic interior"
                  fill
                  priority
                  className="object-cover"
                  src="/images/interior.jpg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </ImageReveal>
              {/* Floating Accents */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section (Bento Grid) */}
      <section className="bg-surface-container-low py-32 border-y border-on-surface/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <FadeIn>
              <h2 className="font-headline text-3xl md:text-4xl font-medium text-on-surface">Unsere Kernwerte</h2>
              <p className="font-body text-on-surface-variant leading-relaxed text-lg">
                Das Fundament unseres täglichen Handelns und unser Versprechen an Sie.
              </p>
            </FadeIn>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 auto-rows-[minmax(280px,auto)]">
            {/* Value 1 */}
            <StaggerItem className="bg-surface-container-lowest rounded-2xl p-8 lg:p-10 shadow-sm border border-on-surface/5 hover:border-primary/20 transition-all duration-500 flex flex-col justify-between group">
              <div className="w-14 h-14 rounded-xl bg-primary-fixed flex items-center justify-center mb-6 group-hover:bg-primary group-hover:rotate-6 transition-all duration-500">
                <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-3xl transition-colors duration-300">favorite</span>
              </div>
              <div>
                <h3 className="font-headline text-2xl font-bold mb-4 text-on-surface">Empathie</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">
                  Wir begegnen jedem Patienten mit aufrichtigem Verständnis und nehmen uns die Zeit, zuzuhören. Ihre Sorgen sind unser Anliegen.
                </p>
              </div>
            </StaggerItem>

            {/* Value 2 - Spans 2 cols */}
            <StaggerItem className="bg-surface-container-lowest rounded-2xl p-8 lg:p-10 shadow-sm border border-on-surface/5 md:col-span-2 group hover:border-primary/20 transition-all duration-500">
              <div className="flex flex-col h-full justify-between">
                <div className="w-14 h-14 rounded-xl bg-primary-fixed flex items-center justify-center mb-6 group-hover:bg-primary group-hover:-rotate-6 transition-all duration-500">
                  <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-3xl transition-colors duration-300">workspace_premium</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
                  <div>
                    <h3 className="font-headline text-2xl font-bold mb-4 text-on-surface">Exzellenz</h3>
                    <p className="font-body text-on-surface-variant leading-relaxed">
                      Höchste medizinische Qualität ist unser Standard. Durch ständige Weiterbildung und modernste Diagnostik garantieren wir Behandlungen auf Weltniveau.
                    </p>
                  </div>
                  <div className="hidden md:block h-40 rounded-xl bg-surface-variant overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
                    <Image
                      alt="Medical excellence"
                      fill
                      className="object-cover opacity-80"
                      src="/images/service-diag.jpg"
                    />
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Value 3 */}
            <StaggerItem className="bg-surface-container-lowest rounded-2xl p-8 lg:p-10 shadow-sm border border-on-surface/5 hover:border-primary/20 transition-all duration-500 flex flex-col justify-between group">
              <div className="w-14 h-14 rounded-xl bg-primary-fixed flex items-center justify-center mb-6 group-hover:bg-primary group-hover:rotate-6 transition-all duration-500">
                <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-3xl transition-colors duration-300">science</span>
              </div>
              <div>
                <h3 className="font-headline text-2xl font-bold mb-4 text-on-surface">Innovation</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">
                  Wir integrieren neueste wissenschaftliche Erkenntnisse und schonende Technologien, um Heilungsprozesse zu optimieren.
                </p>
              </div>
            </StaggerItem>

            {/* Value 4 - Spans 2 cols */}
            <StaggerItem className="bg-surface-container-lowest rounded-2xl p-8 lg:p-10 shadow-sm border border-on-surface/5 md:col-span-2 group hover:border-primary/20 transition-all duration-500">
              <div className="w-14 h-14 rounded-xl bg-primary-fixed flex items-center justify-center mb-6 group-hover:bg-primary group-hover:-rotate-6 transition-all duration-500">
                <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-3xl transition-colors duration-300">verified_user</span>
              </div>
              <div className="max-w-2xl">
                <h3 className="font-headline text-2xl font-bold mb-4 text-on-surface">Integrität</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">
                  Transparenz in der Beratung und Aufrichtigkeit in der Diagnose sind für uns unabdingbar. Wir empfehlen nur Behandlungen, von denen wir tiefstens überzeugt sind.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20 items-start">
            <div className="lg:w-1/3 lg:sticky lg:top-32 space-y-6">
              <FadeIn>
                <h2 className="font-headline text-3xl md:text-4xl font-medium text-on-surface">Geprüfte Qualität</h2>
                <p className="font-body text-lg text-on-surface-variant leading-relaxed">
                  Unsere hohen Standards werden regelmäßig von unabhängigen Instituten geprüft und zertifiziert. Ihr Vertrauen ist unsere größte Auszeichnung.
                </p>
              </FadeIn>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'TÜV SÜD ISO 9001', icon: 'verified', desc: 'Zertifiziertes Qualitätsmanagement in der Patientenversorgung.' },
                { title: 'Focus Top-Klinik 2024', icon: 'local_hospital', desc: 'Ausgezeichnet für herausragende Leistungen.' },
                { title: 'Hygiene-Zertifikat Gold', icon: 'shield_with_heart', desc: 'Höchste Standards in der klinischen Infektionsprävention.' },
                { title: 'Green Hospital', icon: 'eco', desc: 'Nachhaltiges und ressourcenschonendes Klinikmanagement.' }
              ].map((cert, index) => (
                <FadeIn key={cert.title} delay={index * 0.1}>
                  <div className="p-8 rounded-2xl border border-on-surface/5 hover:border-primary/20 transition-all bg-surface-container-lowest flex items-start gap-6 group hover:shadow-xl hover:shadow-primary/5">
                    <span className="material-symbols-outlined text-primary text-4xl group-hover:scale-110 transition-transform duration-500">{cert.icon}</span>
                    <div>
                      <h4 className="font-bold text-on-surface text-lg mb-2">{cert.title}</h4>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{cert.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modern High-End CTA */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-on-surface text-surface rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_-20%,rgba(0,93,172,0.15),transparent)] pointer-events-none" />
          <FadeIn>
            <h2 className="font-headline text-4xl md:text-5xl font-light mb-8 italic">
              Bereit für Ihre <span className="font-bold not-italic text-primary">Spitzenmedizin?</span>
            </h2>
            <p className="text-xl opacity-80 mb-12 max-w-2xl mx-auto">
              Lernen Sie unser Expertenteam persönlich kennen und lassen Sie uns gemeinsam den besten Weg für Ihre Gesundheit finden.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/team" className="px-12 py-5 bg-primary text-on-primary rounded-full font-bold hover:scale-105 transition-all shadow-lg shadow-primary/20">
                Unser Team
              </Link>
              <Link href="/termin" className="px-12 py-5 border border-surface/20 text-surface rounded-full font-bold hover:bg-surface/10 transition-all">
                Termin vereinbaren
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
