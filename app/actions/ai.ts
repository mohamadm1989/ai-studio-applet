"use server";

import { getChatResponse } from "@/lib/ai";

export async function sendMessage(message: string, history: { role: "user" | "model", content: string }[]) {
    // Convert history to Gemini format
    const geminiHistory = history.map(item => ({
        role: item.role,
        parts: [{ text: item.content }]
    }));

    return await getChatResponse(message, geminiHistory);
}
