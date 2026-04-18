import { FadeIn } from '@/components/motion';

export default function ImpressumPage() {
  return (
    <main className="pt-[140px] pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <span className="text-primary font-medium tracking-wider text-sm uppercase mb-4 block">Rechtliche Hinweise</span>
          <h1 className="text-4xl md:text-[56px] leading-tight font-bold text-on-surface mb-12 tracking-tight">
            Impressum
          </h1>
          
          <div className="space-y-8 text-on-surface-variant font-light leading-relaxed">
            <section className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">Angaben gemäß § 5 TMG</h2>
              <p>
                <strong>Klinik am Dom GmbH</strong><br />
                Domkloster 4<br />
                50667 Köln<br />
              </p>
            </section>

            <section className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-xl font-semibold text-on-surface mb-4">Vertreten durch</h2>
              <p>
                Prof. Dr. med. Thomas Weber (Ärztlicher Direktor)<br />
                Dr. med. Sarah Fischer (Geschäftsführerin)
              </p>
            </section>

            <section className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-xl font-semibold text-on-surface mb-4">Kontakt</h2>
              <p>
                Telefon: +49 (0) 221 123 4567<br />
                Telefax: +49 (0) 221 123 4568<br />
                E-Mail: info@klinikamdom.de
              </p>
            </section>

            <section className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-xl font-semibold text-on-surface mb-4">Registereintrag</h2>
              <p>
                Eintragung im Handelsregister.<br />
                Registergericht: Amtsgericht Köln<br />
                Registernummer: HRB 123456
              </p>
            </section>

            <section className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-xl font-semibold text-on-surface mb-4">Umsatzsteuer-ID</h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
                DE 123 456 789
              </p>
            </section>

            <section className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-xl font-semibold text-on-surface mb-4">Aufsichtsbehörde & Berufsbezeichnung</h2>
              <p>
                <strong>Zuständige Ärztekammer:</strong><br />
                Ärztekammer Nordrhein<br />
                Tersteegenstraße 9, 40474 Düsseldorf<br />
                <a href="https://www.aekno.de/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.aekno.de</a>
              </p>
              <br />
              <p>
                <strong>Zuständige Kassenärztliche Vereinigung:</strong><br />
                Kassenärztliche Vereinigung Nordrhein<br />
                Tersteegenstraße 9, 40474 Düsseldorf
              </p>
              <br />
              <p>
                <strong>Berufsbezeichnung:</strong><br />
                Arzt / Ärztin (verliehen in der Bundesrepublik Deutschland)
              </p>
              <br />
              <p>
                <strong>Berufsrechtliche Regelungen:</strong><br />
                - Berufsordnung für die nordrheinischen Ärztinnen und Ärzte<br />
                - Heilberufsgesetz des Landes NRW<br />
                Die Regelungen können bei der zuständigen Landesärztekammer eingesehen werden.
              </p>
            </section>

            <section className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-xl font-semibold text-on-surface mb-4">Verbraucher&shy;streit&shy;beilegung / Universal&shy;schlichtungs&shy;stelle</h2>
              <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </section>
          </div>
        </FadeIn>
      </div>
    </main>
  );
}
