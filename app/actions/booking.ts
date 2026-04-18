'use server';

import { BookingSchema, type BookingFormData } from '@/features/booking/schema';
import fs from 'fs/promises';
import path from 'path';

export async function createBooking(data: BookingFormData) {
    // Validate data on the server
    const validatedData = BookingSchema.safeParse(data);

    if (!validatedData.success) {
        return {
            success: false,
            error: validatedData.error.flatten().fieldErrors,
        };
    }

    const booking = {
        ...validatedData.data,
        id: Math.random().toString(36).substring(7),
        createdAt: new Date().toISOString(),
    };

    try {
        // Persistent Storage
        const filePath = path.join(process.cwd(), 'data', 'bookings.json');
        let currentBookings = [];
        try {
            const fileContent = await fs.readFile(filePath, 'utf-8');
            currentBookings = JSON.parse(fileContent);
        } catch (e) {
            // File doesn't exist yet
        }
        currentBookings.push(booking);
        await fs.writeFile(filePath, JSON.stringify(currentBookings, null, 2));

        // Generate Google Calendar Link for the Admin/Doctor
        const { date, time, firstName, lastName, serviceId } = booking;
        const startTime = `${date.replace(/-/g, '')}T${time.replace(/:/g, '')}00Z`;
        const endTime = `${date.replace(/-/g, '')}T${(parseInt(time.split(':')[0]) + 1).toString().padStart(2, '0')}${time.split(':')[1]}00Z`;

        const gCalUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=Termin:+${serviceId}+(${firstName}+${lastName})&dates=${startTime}/${endTime}&details=Patient:+${firstName}+${lastName}%0AEmail:+${booking.email}%0ATelefon:+${booking.phone}&location=Domkloster+4,+50667+K%C3%B6ln`;

        console.log('SERVER ACTION: Booking automated:', booking);

        return {
            success: true,
            message: 'Ihre Terminanfrage wurde erfolgreich gespeichert und an das Team weitergeleitet.',
            calendarLink: gCalUrl,
        };
    } catch (error) {
        console.error("Booking Error:", error);
        return {
            success: false,
            message: 'Ein Fehler ist beim Speichern Ihrer Anfrage aufgetreten.',
        };
    }
}
