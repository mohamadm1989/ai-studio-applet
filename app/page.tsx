'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FadeIn, StaggerContainer, StaggerItem, ImageReveal } from '@/components/motion';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <>
      {/* Main Content Canvas */}
      <main className="flex-grow pt-[120px]">
        {/* Hero Section */}
        <section className="relative min-h-[750px] lg:min-h-[90vh] flex items-center justify-start overflow-hidden border-b border-outline-variant/10">

          {/* Full-width Background Image & Gradient Overlay */}
          <div className="absolute inset-0 z-0 bg-black">
            {/* Using a very wide, clean, modern hospital waiting area / lobby photo */}
            <Image
              priority
              fill
              sizes="100vw"
              referrerPolicy="no-referrer"
              alt="Klinik am Dom Premium Facility"
              className="object-cover object-center opacity-80"
              src="/images/hero-bg.jpg"
            />
            {/* Heavy Dark Gradient Overlay - Fades from black on the left to transparent on the right */}
            <div className="absolute inset-0 bg-black/70 md:bg-black/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/95 lg:via-black/70 lg:to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full z-10 relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div className="space-y-6 pt-24 pb-16 lg:py-24 relative z-20">
              <FadeIn delay={0.1} priority>
                <div className="inline-flex items-center gap-2 mb-8">
                  <span className="text-white/80 text-sm md:text-base font-semibold uppercase tracking-[0.2em] border border-white/20 bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg">
                    Premium Privatklinik
                  </span>
                </div>

                <h1 className="text-[44px] md:text-[60px] lg:text-[70px] leading-[1.05] font-headline font-bold text-white tracking-tight text-balance shadow-black/50 drop-shadow-lg">
                  Gesundheit ist <br className="hidden md:block" /> unberechenbar. <br />
                  <span className="text-primary drop-shadow-md">
                    Wir
                  </span> sind es nicht.
                </h1>
                <p className="text-white/80 text-lg md:text-xl leading-relaxed mt-8 max-w-lg text-balance drop-shadow-md font-light">
                  Die führende Adresse für Spitzenmedizin in Deutschland. Erleben Sie höchste Expertise und modernste Technologie in einem exklusiven Ambiente.
                </p>
              </FadeIn>

              <FadeIn delay={0.2} priority className="w-full pt-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <Link href="/termin" className="inline-flex items-center justify-center bg-primary text-white font-medium px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 w-full sm:w-auto text-lg leading-none">
                    Termin anfragen
                  </Link>
                  <Link href="/leistungen" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md font-medium px-8 py-4 rounded-xl transition-all duration-300 w-full sm:w-auto text-lg leading-none">
                    Unsere Bereiche
                  </Link>
                </div>

                {/* Search / Fast action */}
                <div className="mt-8 relative max-w-md group">
                  <div className="relative flex items-center w-full bg-black/40 border border-white/20 backdrop-blur-md rounded-xl px-2 py-2 shadow-sm transition-all focus-within:border-primary focus-within:bg-black/60">
                    <span aria-hidden="true" className="material-symbols-outlined text-white/60 ml-3 mr-2">search</span>
                    <input
                      type="text"
                      aria-label="Fachbereich oder Arzt finden"
                      placeholder="Fachbereich oder Arzt finden..."
                      className="w-full bg-transparent border-0 focus:ring-0 p-2 text-white placeholder:text-white/50 text-base outline-none"
                    />
                    <button aria-label="Suchen" className="bg-primary/20 hover:bg-primary/40 text-primary p-2 rounded-lg transition-colors flex items-center justify-center">
                      <span aria-hidden="true" className="material-symbols-outlined text-sm font-bold block">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Side - Floating Glass Elements (Instead of an image mask, we float these over the pure background) */}
            <div className="relative h-full w-full hidden lg:flex items-center justify-center pt-20">

              <div className="relative w-[450px] h-[450px] flex items-center justify-center">
                {/* Floating Stat - Top Right */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, duration: 0.5 }}
                  className="absolute top-0 right-0 z-20"
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="bg-black/50 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-white/20 flex flex-col gap-2 min-w-[200px]"
                  >
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-2 border border-primary/30">
                      <span className="material-symbols-outlined text-[24px]">local_hospital</span>
                    </div>
                    <p className="text-3xl font-bold text-white leading-none">24/7</p>
                    <p className="text-sm font-medium text-white/70 uppercase tracking-wider mt-1">Notfallambulanz</p>
                  </motion.div>
                </motion.div>

                {/* Floating Stat - Middle Left */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, duration: 0.5 }}
                  className="absolute top-[40%] -left-[10%] z-20"
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                      <span className="material-symbols-outlined text-[24px]">verified</span>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white leading-none">15k+</p>
                      <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mt-1">Erfolgreiche OPs</p>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Floating Stat - Bottom Right */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute bottom-[10%] right-[10%] z-20"
                >
                  <motion.div
                    animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="bg-black/60 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-white/20 flex flex-col gap-4"
                  >
                    <div className="flex -space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gray-600 border-2 border-slate-800 overflow-hidden relative"><Image src="/images/patient1.jpg" alt="Patient" fill className="object-cover" /></div>
                      <div className="w-10 h-10 rounded-full bg-gray-600 border-2 border-slate-800 overflow-hidden relative"><Image src="/images/patient2.jpg" alt="Patient" fill className="object-cover" /></div>
                      <div className="w-10 h-10 rounded-full bg-gray-600 border-2 border-slate-800 overflow-hidden relative"><Image src="/images/patient3.jpg" alt="Patient" fill className="object-cover" /></div>
                      <div className="w-10 h-10 rounded-full bg-primary border-2 border-slate-800 flex items-center justify-center text-white text-[11px] font-bold z-10 relative shadow-[0_0_10px_rgba(56,189,248,0.5)]">+9k</div>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Überaus zufriedene</p>
                      <p className="text-xs text-white/60">Patientenstimmen (2025)</p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* Services Preview (Bento Grid) */}
        <section className="py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-8">
            <FadeIn className="mb-16 max-w-2xl">
              <h2 className="text-[32px] font-headline font-semibold text-on-surface mb-4">Medizinische Fachbereiche</h2>
              <p className="text-on-surface-variant text-body-lg leading-relaxed">Spezialisierte Expertise für Ihre individuelle Gesundheit. Wir bieten umfassende Diagnostik und Therapie auf dem neuesten Stand der Wissenschaft.</p>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <StaggerItem className="relative group rounded-xl h-full">
                <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="relative p-[1.5px] rounded-xl overflow-hidden h-full flex bg-outline-variant/20 shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-shadow duration-300 group-hover:shadow-lg">
                  {/* Moving line (Border Beam) */}
                  <div className="absolute top-1/2 left-1/2 w-[250%] h-[250%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_60%,currentColor_85%,white_100%)] text-primary transition-opacity duration-700 pointer-events-none" />

                  {/* Inner Content */}
                  <div className="relative z-10 w-full h-full bg-surface-container-lowest p-8 rounded-[10px] overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 group-hover:scale-125 transition-transform duration-500 ease-out" />
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                      <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 0" }}>favorite</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-on-surface">Kardiologie</h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm">Umfassende Herz-Kreislauf-Diagnostik und präventive Kardiologie für ein gesundes Herz.</p>
                  </div>
                </div>
              </StaggerItem>
              {/* Card 2 */}
              <StaggerItem className="relative group rounded-xl h-full">
                <div className="absolute inset-0 bg-[#38bdf8]/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="relative p-[1.5px] rounded-xl overflow-hidden h-full flex bg-outline-variant/20 shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-shadow duration-300 group-hover:shadow-lg">
                  {/* Moving line (Border Beam) */}
                  <div className="absolute top-1/2 left-1/2 w-[250%] h-[250%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_60%,currentColor_85%,white_100%)] text-[#38bdf8] transition-opacity duration-700 pointer-events-none" />

                  {/* Inner Content */}
                  <div className="relative z-10 w-full h-full bg-surface-container-lowest p-8 rounded-[10px] overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#38bdf8]/5 rounded-bl-[100px] -z-10 group-hover:scale-125 transition-transform duration-500 ease-out" />
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-[#38bdf8] group-hover:text-white transition-colors duration-300">
                      <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 0" }}>accessibility_new</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-on-surface">Orthopädie</h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm">Spezialisierte Behandlung des gesamten Bewegungsapparates für neue Mobilität.</p>
                  </div>
                </div>
              </StaggerItem>
              {/* Card 3 */}
              <StaggerItem className="relative group rounded-xl h-full">
                <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="relative p-[1.5px] rounded-xl overflow-hidden h-full flex bg-outline-variant/20 shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-shadow duration-300 group-hover:shadow-lg">
                  {/* Moving line (Border Beam) */}
                  <div className="absolute top-1/2 left-1/2 w-[250%] h-[250%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_60%,currentColor_85%,white_100%)] text-primary transition-opacity duration-700 pointer-events-none" />

                  {/* Inner Content */}
                  <div className="relative z-10 w-full h-full bg-surface-container-lowest p-8 rounded-[10px] overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 group-hover:scale-125 transition-transform duration-500 ease-out" />
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                      <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 0" }}>medical_services</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-on-surface">Allgemeinmedizin</h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm">Ganzheitliche hausärztliche Versorgung und individuelle Gesundheitsvorsorge.</p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* Warum wir? (Value Proposition) */}
        <section id="about" className="py-32 relative bg-surface-container-low overflow-hidden">
          {/* Ambient Background Glow for About Section */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] mix-blend-multiply opacity-70" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#38bdf8]/10 rounded-full blur-[100px] mix-blend-multiply opacity-50" />
          </div>

          <div className="max-w-7xl mx-auto px-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <FadeIn>
                  <h2 className="text-[32px] font-headline font-semibold text-on-surface mb-6">Darum Klinik am Dom</h2>
                </FadeIn>
                <StaggerContainer delayChildren={0.2} staggerChildren={0.15} className="space-y-8 mt-12">
                  <StaggerItem className="flex gap-6 group">
                    <div className="shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-on-surface mb-2">Langjährige Erfahrung</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">Unser Team aus Spezialisten verfügt über jahrzehntelange klinische Erfahrung auf höchstem Niveau.</p>
                    </div>
                  </StaggerItem>
                  <StaggerItem className="flex gap-6 group">
                    <div className="shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>biotech</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-on-surface mb-2">Modernste Technologie</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">Wir nutzen innovative medizinische Geräte für präzise Diagnosen und schonende Behandlungen.</p>
                    </div>
                  </StaggerItem>
                  <StaggerItem className="flex gap-6 group">
                    <div className="shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>diversity_1</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-on-surface mb-2">Persönliche Fürsorge</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">Der Mensch steht im Mittelpunkt. Wir nehmen uns Zeit für Ihre individuellen Anliegen.</p>
                    </div>
                  </StaggerItem>
                </StaggerContainer>
              </div>
              <FadeIn direction="right" className="relative">
                <div className="aspect-square rounded-full overflow-hidden bg-surface shadow-[0_20px_40px_-10px_rgba(0,93,172,0.1)] p-4 hover:shadow-[0_24px_48px_-12px_rgba(0,93,172,0.15)] transition-shadow duration-500">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                      alt="Doctor examining patient"
                      className="w-full h-full object-cover"
                      data-alt="Professional doctor in white coat talking reassuringly to a patient, bright clean clinic room, soft natural lighting, high end medical photography"
                      src="/images/service-diag.jpg"
                    />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Doctors Preview */}
        <section className="py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-8">
            <FadeIn className="flex justify-between items-end mb-16">
              <div className="max-w-xl">
                <h2 className="text-[32px] font-headline font-semibold text-on-surface mb-4">Unser Ärzte-Team</h2>
                <p className="text-on-surface-variant text-body-lg leading-relaxed">Exzellenz durch Spezialisierung. Lernen Sie unsere leitenden Mediziner kennen.</p>
              </div>
              <Link href="/team" className="hidden md:flex items-center text-primary font-medium hover:text-primary-container transition-colors group">
                Alle Ärzte <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform duration-300">arrow_forward</span>
              </Link>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Doc 1 */}
              <StaggerItem className="group cursor-pointer">
                <div className="aspect-[3/4] rounded-xl overflow-hidden mb-6 bg-surface-container relative">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 z-10" />
                  <Image alt="Prof. Dr. med. Stefan Müller" fill className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out" src="/images/doc-mueller.jpg" />
                </div>
                <h3 className="text-lg font-semibold text-on-surface">Prof. Dr. med. Stefan Müller</h3>
                <p className="text-primary text-sm mt-2">Chefarzt Kardiologie</p>
              </StaggerItem>
              {/* Doc 2 */}
              <StaggerItem className="group cursor-pointer">
                <div className="aspect-[3/4] rounded-xl overflow-hidden mb-6 bg-surface-container relative">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 z-10" />
                  <Image alt="Dr. med. Anna Schmidt" fill className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out" src="/images/doc-schmidt.jpg" />
                </div>
                <h3 className="text-lg font-semibold text-on-surface">Dr. med. Anna Schmidt</h3>
                <p className="text-primary text-sm mt-2">Leitende Oberärztin Neurologie</p>
              </StaggerItem>
              {/* Doc 3 */}
              <StaggerItem className="group cursor-pointer">
                <div className="aspect-[3/4] rounded-xl overflow-hidden mb-6 bg-surface-container relative">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 z-10" />
                  <Image alt="Dr. med. Lukas Weber" fill className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out" src="/images/doc-lukas-weber.jpg" />
                </div>
                <h3 className="text-lg font-semibold text-on-surface">Dr. med. Lukas Weber</h3>
                <p className="text-primary text-sm mt-2">Facharzt Orthopädie</p>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* 1. CX/Trust Addition: Testimonials (Patientenstimmen) */}
        <section className="py-32 bg-surface-container-low overflow-hidden relative">
          <div className="absolute left-0 top-0 w-1/3 h-full bg-gradient-to-r from-surface-container-low to-transparent z-10 pointer-events-none hidden md:block" />
          <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-surface-container-low to-transparent z-10 pointer-events-none hidden md:block" />

          <div className="max-w-7xl mx-auto px-8 relative z-20">
            <FadeIn className="mb-16 text-center max-w-2xl mx-auto">
              <span className="text-primary font-medium tracking-wider text-sm uppercase mb-3 block">Patientenstimmen</span>
              <h2 className="text-[32px] md:text-4xl font-headline font-semibold text-on-surface mb-4">Das sagen unsere Patienten</h2>
              <p className="text-on-surface-variant text-lg">Echte Erfahrungen von Menschen, die uns ihre Gesundheit anvertraut haben.</p>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-outline-variant/10 relative">
                <span className="material-symbols-outlined absolute top-6 right-6 text-4xl text-primary/10" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(star => <span key={star} className="material-symbols-outlined text-[#f59e0b] text-base" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                </div>
                <p className="text-on-surface-variant font-light italic leading-relaxed mb-8">
                  &quot;Ich wurde nach einem Sportunfall in der Orthopädie behandelt. Vom Empfang bis zur Nachsorge war alles perfekt organisiert. Absolute Spitzenmedizin mit Herz!&quot;
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">M</div>
                  <div>
                    <h4 className="font-semibold text-sm text-on-surface">Markus T.</h4>
                    <span className="text-xs text-on-surface-variant">Patient, Orthopädie</span>
                  </div>
                </div>
              </StaggerItem>

              {/* Testimonial 2 */}
              <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-outline-variant/10 relative">
                <span className="material-symbols-outlined absolute top-6 right-6 text-4xl text-primary/10" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(star => <span key={star} className="material-symbols-outlined text-[#f59e0b] text-base" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                </div>
                <p className="text-on-surface-variant font-light italic leading-relaxed mb-8">
                  &quot;Die Kardiologen nehmen sich unglaublich viel Zeit für die Diagnose. Keine Massenabfertigung, sondern echtes Zuhören. Ich fühle mich hier extrem sicher.&quot;
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">S</div>
                  <div>
                    <h4 className="font-semibold text-sm text-on-surface">Sarah v. L.</h4>
                    <span className="text-xs text-on-surface-variant">Patientin, Kardiologie</span>
                  </div>
                </div>
              </StaggerItem>

              {/* Testimonial 3 */}
              <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-outline-variant/10 relative">
                <span className="material-symbols-outlined absolute top-6 right-6 text-4xl text-primary/10" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(star => <span key={star} className="material-symbols-outlined text-[#f59e0b] text-base" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                </div>
                <p className="text-on-surface-variant font-light italic leading-relaxed mb-8">
                  &quot;Moderne Ausstattung und ein fantastisches Pflegepersonal. Die Klinik am Dom hält genau das, was der Premium-Anspruch verspricht. Sehr empfehlenswert.&quot;
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">J</div>
                  <div>
                    <h4 className="font-semibold text-sm text-on-surface">Johannes K.</h4>
                    <span className="text-xs text-on-surface-variant">Patient, Innere Medizin</span>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* 3. CX/Information Addition: Interactive FAQ */}
        <section className="py-32 bg-surface border-y border-outline-variant/10">
          <div className="max-w-4xl mx-auto px-8">
            <FadeIn className="text-center mb-16">
              <span className="text-primary font-medium tracking-wider text-sm uppercase mb-3 block">Häufige Fragen</span>
              <h2 className="text-[32px] md:text-4xl font-headline font-semibold text-on-surface mb-4">Gut informiert zu Ihrem Termin</h2>
              <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">Die wichtigsten Antworten auf Ihre Fragen rund um den Aufenthalt und die Behandlung in der Klinik am Dom.</p>
            </FadeIn>

            <StaggerContainer className="flex flex-col gap-4">
              {[
                {
                  q: "Kann ich als gesetzlich versicherter Patient zu Ihnen kommen?",
                  a: "Wir sind eine Privatklinik, behandeln jedoch selbstverständlich auch gesetzlich versicherte Patienten als Selbstzahler. Über die genauen Kostenstrukturen informieren wir Sie transparent vor Behandlungsbeginn."
                },
                {
                  q: "Wie lang sind die Wartezeiten für einen Termin?",
                  a: "Dank unserer effizienten Organisation erhalten Sie bei akuten Beschwerden in der Regel innerhalb von 24 bis 48 Stunden einen Termin. Für Routineuntersuchungen liegt die Wartezeit bei wenigen Tagen."
                },
                {
                  q: "Gibt es Parkmöglichkeiten direkt an der Klinik?",
                  a: "Ja, wir verfügen über eine hauseigene, gesicherte Tiefgarage exklusiv für unsere Patienten. Sie können entspannt anreisen und mit dem Aufzug direkt in unsere Empfangshalle fahren."
                },
                {
                  q: "Werden alle Operationen minimalinvasiv durchgeführt?",
                  a: "Wo immer es medizinisch sinnvoll und möglich ist, bevorzugen wir schonende, minimalinvasive Verfahren. Dies ermöglicht eine schnellere Heilung und kürzere Liegezeiten. Ihr behandelnder Arzt bespricht die beste Methode individuell mit Ihnen."
                }
              ].map((faq, index) => (
                <StaggerItem key={index}>
                  <details className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex items-center justify-between p-6 cursor-pointer text-on-surface font-semibold text-lg hover:bg-surface-container-low transition-colors duration-300">
                      {faq.q}
                      <span className="material-symbols-outlined text-primary transition-transform duration-300 group-open:-rotate-180">expand_more</span>
                    </summary>
                    <div className="px-6 pb-6 text-on-surface-variant leading-relaxed border-t border-outline-variant/10 pt-4">
                      {faq.a}
                    </div>
                  </details>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* 4. CX/Conversion Addition: The Mega CTA */}
        <section className="py-32 relative overflow-hidden bg-surface">
          {/* Deep Cinematic Glow for the Mega CTA */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] mix-blend-multiply opacity-80" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#38bdf8]/10 rounded-[100%] blur-[100px] mix-blend-multiply opacity-60" />
          </div>

          <div className="max-w-5xl mx-auto px-8 text-center relative z-10">
            <FadeIn>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-highest border border-outline-variant/20 tracking-wide text-sm font-medium text-on-surface mb-8">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Kurzfristige Termine verfügbar
              </span>
              <h2 className="text-4xl md:text-6xl leading-[1.1] font-headline font-bold text-on-surface mb-8 tracking-tight">
                Ihre Gesundheit duldet <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#38bdf8]">keinen Aufschub.</span>
              </h2>
              <p className="text-lg md:text-xl text-on-surface-variant mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                Unsere Experten der Klinik am Dom sind bereit, Ihnen zuzuhören und Sie mit modernster Medizin zu behandeln. Machen Sie den ersten Schritt.
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
                <Link href="/termin" className="group relative inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-lg font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,93,172,0.4)] hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto">
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10 flex items-center gap-2">
                    Jetzt Termin vereinbaren
                    <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                  </span>
                </Link>

                <a href="tel:+492211234567" className="group inline-flex items-center justify-center px-8 py-4 rounded-lg font-medium text-lg text-on-surface border border-outline-variant/40 hover:border-primary/40 hover:bg-surface-container-low transition-all duration-300 w-full sm:w-auto">
                  <span className="material-symbols-outlined text-primary mr-3 transition-transform duration-300 group-hover:-rotate-12">call</span>
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-xs text-on-surface-variant">Direkter Kontakt</span>
                    <span className="font-semibold">+49 221 1234567</span>
                  </div>
                </a>
              </div>

              <div className="mt-12 flex items-center justify-center gap-6 text-sm text-on-surface-variant font-medium">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary/70 text-[18px]">verified_user</span>
                  ISO 9001
                </div>
                <div className="w-1 h-1 rounded-full bg-outline-variant/50"></div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary/70 text-[18px]">workspace_premium</span>
                  Focus Top-Klinik
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  );
}
