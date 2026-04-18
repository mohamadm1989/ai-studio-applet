import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion';

export default function DatenschutzPage() {
  return (
    <main className="pt-[140px] pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <span className="text-primary font-medium tracking-wider text-sm uppercase mb-4 block">Informationen zur Verarbeitung</span>
          <h1 className="text-4xl md:text-[56px] leading-tight font-bold text-on-surface mb-12 tracking-tight">
            Datenschutzerklärung
          </h1>
          <p className="text-on-surface-variant text-lg mb-12 font-light leading-relaxed">
            Wir freuen uns sehr über Ihr Interesse an unserer Klinik. Datenschutz hat einen besonders hohen Stellenwert für die Geschäftsleitung der Klinik am Dom. Im Folgenden informieren wir Sie über Art, Umfang und Zweck der Erhebung und Verwendung personenbezogener Daten.
          </p>

          <StaggerContainer delayChildren={0.2} staggerChildren={0.1} className="space-y-8 text-on-surface-variant font-light leading-relaxed">
            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">1. Name und Anschrift des für die Verarbeitung Verantwortlichen</h2>
              <p>
                Verantwortlicher im Sinne der Datenschutz-Grundverordnung, sonstiger in den Mitgliedstaaten der Europäischen Union geltenden Datenschutzgesetze und anderer Bestimmungen mit datenschutzrechtlichem Charakter ist die:
              </p>
              <br />
              <p className="font-medium text-on-surface">Klinik am Dom GmbH</p>
              <p>
                Domkloster 4<br />
                50667 Köln<br />
                Deutschland<br />
                Tel.: +49 (0) 221 123 4567<br />
                E-Mail: datenschutz@klinikamdom.de
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">2. Erfassung von allgemeinen Daten und Informationen</h2>
              <p>
                Die Internetseite der Klinik am Dom erfasst mit jedem Aufruf der Internetseite durch eine betroffene Person oder ein automatisiertes System eine Reihe von allgemeinen Daten und Informationen. Diese allgemeinen Daten und Informationen werden in den Logfiles des Servers gespeichert. Erfasst werden können die (1) verwendeten Browsertypen und Versionen, (2) das vom zugreifenden System verwendete Betriebssystem, (3) die Internetseite, von welcher ein zugreifendes System auf unsere Internetseite gelangt (sogenannte Referrer), (4) die Unterwebseiten, welche über ein zugreifendes System auf unserer Internetseite angesteuert werden, (5) das Datum und die Uhrzeit eines Zugriffs auf die Internetseite, (6) eine Internet-Protokoll-Adresse (IP-Adresse) und (7) der Internet-Service-Provider des zugreifenden Systems.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">3. Umgang mit Gesundheitsdaten (Besondere Kategorien personenbezogener Daten)</h2>
              <p>
                Als medizinische Einrichtung unterliegen wir der ärztlichen Schweigepflicht. Gesundheitsdaten (bspw. Diagnosen, Laborwerte, Überweisungen), die Sie uns im Rahmen einer Terminvereinbarung oder vor Ort mitteilen, werden gemäß Art. 9 Abs. 2 lit. h DSGVO i.V.m. § 22 Abs. 1 Nr. 1 lit. b BDSG streng vertraulich behandelt und ausschließlich zum Zweck der medizinischen Diagnostik, Versorgung oder Behandlung verarbeitet.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">4. Terminvereinbarung (Online)</h2>
              <p>
                Treten Sie per E-Mail oder über ein Online-Buchungsformular mit uns in Kontakt, werden die von Ihnen gemachten Angaben zum Zwecke der Bearbeitung der Anfrage (Terminvereinbarung) sowie für mögliche Anschlussfragen gespeichert. Die bei der Buchung eingegebenen Daten wie Name, E-Mail-Adresse und Telefonnummer übertragen wir stets SSL/TLS-verschlüsselt.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">5. Routinemäßige Löschung und Sperrung von personenbezogenen Daten</h2>
              <p>
                Der für die Verarbeitung Verantwortliche verarbeitet und speichert personenbezogene Daten der betroffenen Person nur für den Zeitraum, der zur Erreichung des Speicherungszwecks erforderlich ist oder sofern dies durch den Europäischen Richtlinien- und Verordnungsgeber oder einen anderen Gesetzgeber (insbesondere Aufbewahrungsfristen aus dem Patientenrechtegesetz) vorgesehen wurde.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h2 className="text-2xl font-semibold text-on-surface mb-4">6. Rechte der betroffenen Person</h2>
              <ul className="list-disc pl-5 space-y-2 mt-4">
                <li><strong>Recht auf Auskunft:</strong> Sie haben jederzeit das Recht, unentgeltliche Auskunft über die zu Ihrer Person gespeicherten Daten zu erhalten.</li>
                <li><strong>Recht auf Berichtigung:</strong> Sie haben das Recht, die unverzügliche Berichtigung Sie betreffender unrichtiger personenbezogener Daten zu verlangen.</li>
                <li><strong>Recht auf Löschung (Recht auf Vergessenwerden):</strong> Sie können die Umsetzung der Löschung Ihrer Daten verlangen, sofern dem keine gesetzlichen Aufbewahrungsfristen (z.b. ärztliche Dokumentationspflichten) entgegenstehen.</li>
                <li><strong>Recht auf Einschränkung der Verarbeitung:</strong> Unter bestimmten Voraussetzungen können Sie die Einschränkung der Verarbeitung verlangen.</li>
                <li><strong>Recht auf Datenübertragbarkeit:</strong> Sie haben das Recht, die bereitgestellten medizinischen oder persönlichen Daten in einem strukturierten, gängigen Format zu erhalten (bspw. Patientenakte).</li>
              </ul>
            </StaggerItem>
          </StaggerContainer>
        </FadeIn>
      </div>
    </main>
  );
}
