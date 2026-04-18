import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const clinicContext = `
Du bist ein hilfreicher medizinischer Assistent für die "Klinik am Dom" in Köln.
Deine Aufgabe ist es, Patienten bei Fragen zu helfen und sie zum richtigen Fachbereich oder zur Terminbuchung zu leiten.
Informationen zur Klinik: Standort Domkloster 4, Köln. Buchen auf /termin.
Antworte IMMER auf DEUTSCH.
`;

export async function getChatResponse(userMessage: string, history: { role: "user" | "model", parts: { text: string }[] }[] = []) {
    if (!GEMINI_API_KEY) return "Fehler: API Key fehlt.";

    // We use the verified models from your inventory
    const models = ["gemini-2.0-flash", "gemini-flash-latest"];

    for (const modelName of models) {
        try {
            const model = genAI.getGenerativeModel({
                model: modelName,
                systemInstruction: clinicContext
            });

            // Ensure history starts with user for Gemini requirements
            const chat = model.startChat({
                history: history,
            });

            const result = await chat.sendMessage(userMessage);
            const response = await result.response;
            return response.text();
        } catch (error: any) {
            console.error(`Error with ${modelName}:`, error.message);
            if (error.message?.includes("404")) continue;
            return "Entschuldigung, technische Störung. Bitte rufen Sie uns an.";
        }
    }
    return "Fehler: Kein erreichbares KI-Modell.";
}
