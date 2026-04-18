import { z } from 'zod';

export const BookingSchema = z.object({
  serviceId: z.string().min(1, 'Bitte wählen Sie eine Leistung aus.'),
  date: z.string().min(1, 'Bitte wählen Sie ein Datum aus.'),
  time: z.string().min(1, 'Bitte wählen Sie eine Uhrzeit aus.'),
  firstName: z.string().min(2, 'Vorname muss mindestens 2 Zeichen lang sein.'),
  lastName: z.string().min(2, 'Nachname muss mindestens 2 Zeichen lang sein.'),
  email: z.string().email('Bitte geben Sie eine gültige E-Mail-Adresse ein.'),
  phone: z.string().optional(),
  notes: z.string().max(500, 'Ihre Mitteilung ist zu lang.').optional()
});

export type BookingFormData = z.infer<typeof BookingSchema>;
