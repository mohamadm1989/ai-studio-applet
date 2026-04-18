import { FadeIn } from '@/components/motion';
import { BookingProcess } from '@/features/booking/BookingProcess';

export const metadata = {
  title: 'Termin buchen | Klinik am Dom',
  description: 'Vereinbaren Sie bequem online Ihren Termin in der Klinik am Dom in Köln.',
};

export default function TerminPage() {
  return (
    <main className="pt-32 pb-24 min-h-screen">
      <div className="mb-12 md:mb-16 relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <FadeIn>
            <span className="text-primary font-medium tracking-wider text-sm uppercase mb-4 block">Buchung</span>
            <h1 className="text-4xl md:text-[56px] leading-tight font-bold text-on-surface mb-6 tracking-tight text-balance">
              Termin vereinbaren.
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-on-surface-variant leading-[1.6] max-w-2xl font-light">
              Wählen Sie Ihre gewünschte Leistung und den passenden Zeitpunkt für Ihren Besuch in der Klinik am Dom.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        {/* Multi-Step Booking Form */}
        <BookingProcess />
      </div>
    </main>
  );
}
