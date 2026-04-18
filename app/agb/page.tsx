import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion';

export default function AGBPage() {
  return (
    <main className="pt-[140px] pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <span className="text-primary font-medium tracking-wider text-sm uppercase mb-4 block">Vertragsgrundlagen</span>
          <h1 className="text-4xl md:text-[56px] leading-tight font-bold text-on-surface mb-12 tracking-tight">
            Allgemeine Geschäftsbedingungen
          </h1>
          <p className="text-on-surface-variant text-lg mb-12 font-light leading-relaxed">
            Allgemeine Vertrags- und Behandlungsbedingungen der Klinik am Dom GmbH (Stand: April 2026).
          </p>

          <StaggerContainer delayChildren={0.2} staggerChildren={0.1} className="space-y-8 text-on-surface-variant font-light leading-relaxed">
            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">1. Geltungsbereich</h2>
              <p>
                Die nachfolgenden Allgemeinen Geschäftsbedingungen (AGB) gelten für alle vertraglichen Beziehungen (Behandlungsverträge, Wahlleistungsvereinbarungen) zwischen der Klinik am Dom GmbH (nachfolgend &quot;Klinik&quot;) und dem Patienten. Abweichende Bedingungen des Patienten werden nicht anerkannt, es sei denn, die Klinik stimmt ihrer Geltung ausdrücklich schriftlich zu.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">2. Vertragsschluss / Behandlungsvertrag</h2>
              <p>
                Ein Behandlungsvertrag kommt zustande, wenn der Patient die Klinik zur Inanspruchnahme medizinischer oder diagnostischer Leistungen aufsucht und die Klinik diese Vorab-Leistungen nicht ausdrücklich ablehnt. Der Vertrag bindet die Klinik nicht an die Herbeiführung eines bestimmten Erfolges (z. B. Heilung), sondern an die fachgerechte medizinische Behandlung nach aktuellen Standards.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">3. Terminvereinbarungen und Absagen</h2>
              <p>
                Termine werden individuell vereinbart. Da die Klinik als Bestellpraxis/Bestellklinik organisiert ist, werden die vereinbarten Zeiten exklusiv für den Patienten freigehalten. Kann ein Termin nicht wahrgenommen werden, ist dieser spätestens 24 Stunden vorher abzusagen. Bei kurzfristigeren Absagen oder Nichterscheinen ohne wichtigen Grund behält sich die Klinik das Recht vor, ein Ausfallhonorar in Rechnung zu stellen.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">4. Vergütung und Zahlung (GOÄ)</h2>
              <p>
                Die medizinischen Leistungen werden – sofern keine andere Kostenübernahme durch Kostenträger (bspw. gesetzliche Krankenkassen nach gesonderter Vereinbarung) besteht – dem Patienten nach der Gebührenordnung für Ärzte (GOÄ) in der jeweils gültigen Fassung privat in Rechnung gestellt. Das Honorar ist sofort nach Rechnungsstellung bzw. gemäß dem angegebenen Zahlungsziel ohne Abzug fällig.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">5. Haftung</h2>
              <p>
                Die Klinik haftet für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit, die auf einer fahrlässigen Pflichtverletzung der Klinik oder einer vorsätzlichen oder fahrlässigen Pflichtverletzung eines gesetzlichen Vertreters oder Erfüllungsgehilfen beruhen. Bei sonstigen Schäden haftet die Klinik nur bei Vorsatz oder grober Fahrlässigkeit. Eine Haftung für den Verlust von eingebrachten privaten Wertsachen wird ausgeschlossen.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">6. Hausrecht und Verhaltensregeln</h2>
              <p>
                Der Patient verpflichtet sich, die geltende Hausordnung der Klinik zu respektieren. Den Anweisungen des Personals, insbesondere aus Gründen der Hygiene und Sicherheit, ist Folge zu leisten.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">7. Schlussbestimmungen</h2>
              <p>
                Sollten einzelne Bestimmungen dieser AGB ganz oder teilweise unmöglich oder unwirksam sein, so bleibt die Gültigkeit der übrigen Bestimmungen hiervon unberührt. Es gilt deutsches Recht. Gerichtsstand für alle Streitigkeiten aus dem Behandlungsverhältnis ist Köln, sofern keine zwingenden gesetzlichen Bestimmungen entgegenstehen.
              </p>
            </StaggerItem>
          </StaggerContainer>
        </FadeIn>
      </div>
    </main>
  );
}
