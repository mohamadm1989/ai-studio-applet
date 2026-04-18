'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BookingSchema, type BookingFormData } from './schema';
import { Stethoscope, Activity, Syringe, TestTube2, ArrowRight, CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';
import { FadeIn } from '@/components/motion';
import { Input } from '@/components/ui/Input';
import { createBooking } from '@/app/actions/booking';
import { Skeleton } from '@/components/ui/skeleton';

const services = [
  { id: 'general', title: 'Allgemeine Sprechstunde', desc: 'Erstuntersuchung, Beratung und allgemeine medizinische Anliegen.', icon: Stethoscope },
  { id: 'cardiology', title: 'Kardiologische Untersuchung', desc: 'Spezialisierte Herzuntersuchung, EKG und Belastungstests.', icon: Activity },
  { id: 'vaccine', title: 'Impfberatung & Impfung', desc: 'Reiseimpfungen, Auffrischungen und allgemeine Beratung.', icon: Syringe },
  { id: 'lab', title: 'Blutabnahme & Labor', desc: 'Routinemäßige Blutuntersuchungen und spezielle Laboranalysen.', icon: TestTube2 }
];

export function BookingProcess() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [calendarLink, setCalendarLink] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, watch, setValue, trigger } = useForm<BookingFormData>({
    resolver: zodResolver(BookingSchema),
    defaultValues: {
      serviceId: '',
      date: '',
      time: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      notes: ''
    },
    mode: 'onTouched'
  });

  const selectedService = watch('serviceId');
  const selectedDate = watch('date');
  const selectedTime = watch('time');

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) isValid = await trigger('serviceId');
    if (step === 2) isValid = await trigger(['date', 'time']);

    if (isValid) {
      setStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    try {
      const result = await createBooking(data);
      if (result.success) {
        setCalendarLink(result.calendarLink || null);
        setIsSuccess(true);
      } else {
        console.error("Server validation errors:", result.error);
        alert("Es gab ein Problem mit Ihrer Eingabe. Bitte überprüfen Sie Ihre Daten.");
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <FadeIn className="bg-surface-container-low rounded-xl p-8 md:p-12 flex flex-col items-center text-center gap-6 shadow-sm border border-outline-variant/30">
        <div className="w-[80px] h-[80px] bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-[24px] font-semibold text-on-surface">Terminanfrage gesendet!</h2>
        <p className="text-on-surface-variant max-w-md leading-relaxed">
          Vielen Dank. Wir haben Ihre Buchungsanfrage erhalten. Sie erhalten in Kürze eine Bestätigung per E-Mail.
        </p>
        <div className="flex flex-col md:flex-row gap-4 mt-4">
          {calendarLink && (
            <a
              href={calendarLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-on-primary font-medium px-8 py-3 rounded-[4px] hover:bg-primary/90 transition-all flex items-center gap-2"
            >
              <Activity className="w-5 h-5 text-white" />
              In Google Kalender eintragen
            </a>
          )}
          <button
            onClick={() => window.location.reload()}
            className="text-primary font-medium hover:bg-primary/5 px-8 py-3 rounded-[4px] border border-primary/20 transition-all"
          >
            Neue Anfrage stellen
          </button>
        </div>
      </FadeIn>
    );
  }

  return (
    <div className="w-full flex flex-col gap-[40px]">
      {/* Progress Indicator */}
      <FadeIn delay={0.1} className="flex items-center gap-2 md:gap-4 text-sm font-medium overflow-x-auto pb-4 hide-scrollbar">
        {[
          { num: 1, label: 'Leistung' },
          { num: 2, label: 'Zeitpunkt' },
          { num: 3, label: 'Daten' }
        ].map((s, index) => (
          <div key={s.num} className="flex items-center gap-2 md:gap-4 shrink-0">
            <div className={`flex items-center gap-2 transition-opacity ${step >= s.num ? 'text-primary' : 'text-on-surface-variant opacity-60'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${step === s.num ? 'bg-primary text-on-primary scale-110' : step > s.num ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-on-surface'}`}>
                {step > s.num ? <CheckCircle2 className="w-6 h-6" /> : s.num}
              </div>
              <span>{s.label}</span>
            </div>
            {index < 2 && <div className={`h-[2px] w-8 md:w-[48px] shrink-0 ${step > s.num ? 'bg-primary' : 'bg-surface-variant'}`}></div>}
          </div>
        ))}
      </FadeIn>

      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        {step === 1 && (
          <FadeIn direction="up" className="bg-surface-container-low rounded-xl p-6 md:p-10 flex flex-col gap-8 shadow-sm border border-outline-variant/30">
            <h2 className="text-[24px] font-semibold text-on-surface">Schritt 1: Leistung wählen</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
              {services.map((service) => {
                const isSelected = selectedService === service.id;
                const Icon = service.icon;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => { setValue('serviceId', service.id); trigger('serviceId'); }}
                    className={`w-full p-6 rounded-lg text-left flex flex-col gap-4 group transition-all duration-300 relative ${isSelected
                      ? 'bg-secondary-container outline outline-2 outline-primary shadow-md -translate-y-1'
                      : 'bg-surface-container-lowest border border-outline-variant/50 hover:border-primary/50 hover:shadow-sm hover:-translate-y-1'
                      }`}
                  >
                    {isSelected && <div className="absolute top-4 right-4 text-primary animate-in fade-in zoom-in duration-300"><CheckCircle2 className="w-6 h-6" /></div>}
                    <div className={`w-[48px] h-[48px] rounded-full flex items-center justify-center mb-2 transition-colors duration-300 ${isSelected ? 'bg-surface-container-lowest text-primary' : 'bg-secondary-container text-on-secondary-container group-hover:bg-primary/10 group-hover:text-primary'}`}>
                      <Icon className="w-6 h-6 transition-colors duration-300 text-primary" />
                    </div>
                    <h3 className={`font-semibold text-[20px] transition-colors ${isSelected ? 'text-on-surface' : 'text-on-surface group-hover:text-primary'}`}>{service.title}</h3>
                    <p className="text-[16px] text-on-surface-variant leading-relaxed">{service.desc}</p>
                  </button>
                );
              })}
            </div>
            {errors.serviceId && <p className="text-error mt-2">{errors.serviceId.message}</p>}

            <div className="flex justify-end mt-4 pt-[24px] border-t border-outline-variant/30">
              <button
                type="button"
                onClick={nextStep}
                disabled={!selectedService}
                className={`font-medium px-8 py-4 rounded-[4px] transition-all duration-300 flex items-center gap-2 group ${selectedService ? 'bg-primary text-on-primary hover:bg-primary/90' : 'bg-surface-container-high text-on-surface-variant opacity-50 cursor-not-allowed'}`}
              >
                Weiter zu Schritt 2
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </FadeIn>
        )}

        {step === 2 && (
          <FadeIn direction="left" className="bg-surface-container-low rounded-xl p-6 md:p-10 flex flex-col gap-[32px] shadow-sm border border-outline-variant/30">
            <h2 className="text-[24px] font-semibold text-on-surface">Schritt 2: Zeitpunkt wählen</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px]">
              <div className="flex flex-col gap-[8px]">
                <label className="font-medium text-[16px] text-on-surface">Datum</label>
                <input
                  type="date"
                  {...register('date')}
                  className="w-full h-[48px] rounded-[4px] border border-outline-variant bg-surface px-4 text-on-surface focus-visible:outline-none focus:ring-2 focus:ring-primary"
                  min={new Date().toISOString().split('T')[0]}
                />
                {errors.date && <p className="text-error text-sm mt-2">{errors.date.message}</p>}
              </div>

              <div className="flex flex-col gap-[8px]">
                <label className="font-medium text-[16px] text-on-surface">Uhrzeit</label>
                <select
                  {...register('time')}
                  className="w-full h-[48px] rounded-[4px] border border-outline-variant bg-surface px-4 text-on-surface focus-visible:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Bitte wählen...</option>
                  <option value="08:00">08:00</option>
                  <option value="09:00">09:00</option>
                  <option value="10:00">10:00</option>
                  <option value="11:30">11:30</option>
                  <option value="14:00">14:00</option>
                  <option value="15:30">15:30</option>
                  <option value="17:00">17:00</option>
                </select>
                {errors.time && <p className="text-error text-sm mt-2">{errors.time.message}</p>}
              </div>
            </div>

            <div className="flex justify-between items-center mt-4 pt-[24px] border-t border-outline-variant/30">
              <button type="button" onClick={prevStep} className="flex items-center gap-2 text-[16px] text-on-surface-variant hover:text-primary transition-colors font-medium">
                <ArrowLeft className="w-6 h-6" /> Zurück
              </button>
              <button
                type="button"
                onClick={nextStep}
                disabled={!selectedDate || !selectedTime}
                className={`font-medium px-8 py-4 rounded-[4px] transition-all duration-300 flex items-center gap-2 group ${selectedDate && selectedTime ? 'bg-primary text-on-primary hover:bg-primary/90' : 'bg-surface-container-high text-on-surface-variant opacity-50 cursor-not-allowed'}`}
              >
                Weiter zu Schritt 3
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </FadeIn>
        )}

        {step === 3 && (
          <FadeIn direction="left" className="bg-surface-container-low rounded-xl p-6 md:p-10 flex flex-col gap-[32px] shadow-sm border border-outline-variant/30">
            <h2 className="text-[24px] font-semibold text-on-surface">Schritt 3: Ihre Daten</h2>
            {isSubmitting ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-32 w-full md:col-span-2" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
                <Input label="Vorname" placeholder="Erika" {...register('firstName')} error={errors.firstName?.message} />
                <Input label="Nachname" placeholder="Mustermann" {...register('lastName')} error={errors.lastName?.message} />
                <Input label="E-Mail" type="email" placeholder="erika@beispiel.de" {...register('email')} error={errors.email?.message} />
                <Input label="Telefonnummer (optional)" type="tel" placeholder="+49 123 45678" {...register('phone')} error={errors.phone?.message} />
                <div className="md:col-span-2 flex flex-col gap-[8px]">
                  <label className="text-[16px] font-medium text-on-surface">Mitteilung (optional)</label>
                  <textarea
                    {...register('notes')}
                    className="w-full rounded-[4px] border border-outline-variant bg-surface p-[16px] text-[16px] text-on-surface focus-visible:outline-none focus:ring-2 focus:ring-primary min-h-[128px] resize-y"
                    placeholder="Haben Sie besondere Anliegen oder Vorerkrankungen?"
                  />
                  {errors.notes && <p className="text-error text-sm mt-2">{errors.notes.message}</p>}
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mt-4 pt-[24px] border-t border-outline-variant/30">
              <button type="button" onClick={prevStep} disabled={isSubmitting} className="flex items-center gap-2 text-[16px] text-on-surface-variant hover:text-primary transition-colors font-medium disabled:opacity-50">
                <ArrowLeft className="w-6 h-6" /> Zurück
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="font-medium px-8 py-4 rounded-[4px] bg-primary text-on-primary hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-2 disabled:opacity-75 disabled:cursor-wait"
              >
                {isSubmitting ? (
                  <><Loader2 className="w-6 h-6 animate-spin" /> Wird gesendet...</>
                ) : (
                  <><CheckCircle2 className="w-6 h-6" /> Verbindlich anfragen</>
                )}
              </button>
            </div>
          </FadeIn>
        )}
      </form>
    </div>
  );
}
