'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion';

export default function KontaktPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate a network request
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset success message after a few seconds
    setTimeout(() => {
      setIsSuccess(false);
      // Optional: reset form using a ref if needed, but for now just clear the state
    }, 4000);
  };

  return (
    <main className="pt-32 pb-24 min-h-screen flex flex-col">
      <div className="mb-12 md:mb-16 relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <FadeIn>
            <span className="text-primary font-medium tracking-wider text-sm uppercase mb-4 block">Kontakt</span>
            <h1 className="text-4xl md:text-[56px] leading-tight font-bold text-on-surface mb-6 tracking-tight text-balance">
              Wir sind für Sie da.
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-on-surface-variant leading-[1.6] max-w-2xl font-light">
              Haben Sie Fragen zu unseren medizinischen Leistungen oder möchten Sie einen Termin vereinbaren? Unser Team in Köln steht Ihnen jederzeit zur Verfügung.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Contact Information */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Info Card */}
            <FadeIn delay={0.1} className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_8px_30px_rgb(0,93,172,0.04)]">
              <h2 className="text-[32px] font-headline font-semibold text-on-surface mb-8">
                Kontaktinformationen
              </h2>
              <StaggerContainer delayChildren={0.2} staggerChildren={0.1} className="space-y-8">
                {/* Address */}
                <StaggerItem className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-primary/5 rounded-full text-primary mt-2 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-on-surface mb-1">Klinik am Dom</h3>
                    <p className="text-on-surface-variant leading-relaxed">
                      Domkloster 4<br />
                      50667 Köln<br />
                      Deutschland
                    </p>
                  </div>
                </StaggerItem>
                {/* Phone */}
                <StaggerItem>
                  <a className="flex items-center gap-4 group hover:bg-surface-container-low p-2 -ml-2 rounded-lg transition-colors duration-300" href="tel:+492211234567">
                    <div className="w-12 h-12 flex items-center justify-center bg-primary/5 rounded-full text-primary group-hover:bg-primary/10 transition-colors duration-300">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-on-surface mb-1">Telefon</h3>
                      <p className="text-primary font-medium">+49 221 123 4567</p>
                    </div>
                  </a>
                </StaggerItem>
                {/* Email */}
                <StaggerItem>
                  <a className="flex items-center gap-4 group hover:bg-surface-container-low p-2 -ml-2 rounded-lg transition-colors duration-300" href="mailto:info@klinikamdom.de">
                    <div className="w-12 h-12 flex items-center justify-center bg-primary/5 rounded-full text-primary group-hover:bg-primary/10 transition-colors duration-300">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-on-surface mb-1">E-Mail</h3>
                      <p className="text-primary font-medium">info@klinikamdom.de</p>
                    </div>
                  </a>
                </StaggerItem>
              </StaggerContainer>
            </FadeIn>

            {/* Opening Hours Card */}
            <FadeIn delay={0.2} className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_8px_30px_rgb(0,93,172,0.04)] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ease-out border border-transparent hover:border-outline-variant/10">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-primary">schedule</span>
                <h2 className="text-xl font-headline font-semibold text-on-surface">Öffnungszeiten</h2>
              </div>
              <ul className="space-y-3 text-on-surface-variant">
                <li className="flex justify-between items-center py-2 border-b border-outline-variant/10">
                  <span>Montag - Donnerstag</span>
                  <span className="font-medium text-on-surface">08:00 - 18:00 Uhr</span>
                </li>
                <li className="flex justify-between items-center py-2 border-b border-outline-variant/10">
                  <span>Freitag</span>
                  <span className="font-medium text-on-surface">08:00 - 15:00 Uhr</span>
                </li>
                <li className="flex justify-between items-center py-2 text-tertiary">
                  <span>Samstag &amp; Sonntag</span>
                  <span>Geschlossen</span>
                </li>
              </ul>
            </FadeIn>
          </div>

          {/* Right Column: Contact Form */}
          <FadeIn delay={0.3} direction="left" className="lg:col-span-7">
            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-xl shadow-[0_8px_30px_rgb(0,93,172,0.04)] relative overflow-hidden group">
              {/* Decorative subtle background element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-primary/10 transition-colors duration-700 ease-in-out"></div>
              <h2 className="text-[32px] font-headline font-semibold text-on-surface mb-2 relative z-10">
                Schreiben Sie uns
              </h2>
              <p className="text-on-surface-variant mb-8 relative z-10">
                Füllen Sie das Formular aus und unser Empfangsteam wird sich in Kürze bei Ihnen melden.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10 flex flex-col pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col group/input gap-2">
                    <label className="font-medium text-sm text-on-surface-variant group-focus-within/input:text-primary transition-colors" htmlFor="name">Vollständiger Name</label>
                    <input required className="bg-surface border border-outline-variant/40 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none px-4 py-3 text-base text-on-surface transition-all duration-300 hover:border-outline-variant/60 shadow-sm disabled:opacity-50" id="name" name="name" placeholder="Max Mustermann" type="text" disabled={isSubmitting} />
                  </div>
                  {/* Email */}
                  <div className="flex flex-col group/input gap-2">
                    <label className="font-medium text-sm text-on-surface-variant group-focus-within/input:text-primary transition-colors" htmlFor="email">E-Mail Adresse</label>
                    <input required className="bg-surface border border-outline-variant/40 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none px-4 py-3 text-base text-on-surface transition-all duration-300 hover:border-outline-variant/60 shadow-sm disabled:opacity-50" id="email" name="email" placeholder="max@beispiel.de" type="email" disabled={isSubmitting} />
                  </div>
                </div>
                {/* Subject */}
                <div className="flex flex-col group/input gap-2">
                  <label className="font-medium text-sm text-on-surface-variant group-focus-within/input:text-primary transition-colors" htmlFor="subject">Betreff</label>
                  <input required className="bg-surface border border-outline-variant/40 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none px-4 py-3 text-base text-on-surface transition-all duration-300 hover:border-outline-variant/60 shadow-sm disabled:opacity-50" id="subject" name="subject" placeholder="Worum geht es?" type="text" disabled={isSubmitting} />
                </div>
                {/* Message */}
                <div className="flex flex-col group/input gap-2">
                  <label className="font-medium text-sm text-on-surface-variant group-focus-within/input:text-primary transition-colors" htmlFor="message">Ihre Nachricht</label>
                  <textarea required className="bg-surface border border-outline-variant/40 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none px-4 py-3 text-base text-on-surface resize-y min-h-[120px] transition-all duration-300 hover:border-outline-variant/60 shadow-sm disabled:opacity-50" id="message" name="message" placeholder="Bitte beschreiben Sie Ihr Anliegen..." rows={4} disabled={isSubmitting}></textarea>
                </div>
                {/* Submit Button */}
                <div className="pt-6 relative">
                  <button
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className={`w-full md:w-auto font-medium px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 ${isSuccess
                        ? 'bg-emerald-500 text-white cursor-default'
                        : isSubmitting
                          ? 'bg-primary/70 text-on-primary cursor-not-allowed'
                          : 'bg-primary text-on-primary hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 group/btn'
                      }`}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                        <span>Wird gesendet...</span>
                      </>
                    ) : isSuccess ? (
                      <>
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        <span>Nachricht gesendet!</span>
                      </>
                    ) : (
                      <>
                        <span>Nachricht senden</span>
                        <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform duration-300">send</span>
                      </>
                    )}
                  </button>
                  <p className="text-xs text-on-surface-variant mt-4 font-light opacity-80 leading-relaxed">
                    Mit dem Absenden erklären Sie sich mit unserer Datenschutzerklärung einverstanden. Ihre Daten werden verschlüsselt übertragen.
                  </p>
                </div>
              </form>
            </div>
          </FadeIn>
        </div>

        {/* Integrated Map Section */}
        <FadeIn delay={0.4} className="mt-20 w-full h-96 md:h-[30rem] rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,93,172,0.04)] relative bg-surface-container group border border-outline-variant/10">
          <iframe
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2514.476483569726!2d6.9560927!3d50.941278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bf25b0183b0caf%3A0x6a053c8299834164!2sDomkloster%204%2C%2050667%20K%C3%B6ln!5e0!3m2!1sde!2sde!4v1713400000000!5m2!1sde!2sde"
            title="Klinik am Dom Standort"
            className="opacity-90 grayscale-[0.2] contrast-[0.9] group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-700"
          ></iframe>
        </FadeIn>
      </div>
    </main>
  );
}
