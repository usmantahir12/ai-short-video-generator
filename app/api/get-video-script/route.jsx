import { chatSession } from "@/configs/AiModel";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { prompt } = await req.json();
        console.log("Prompt Received:", prompt);

        // Send message to AI Model
        const result = await chatSession.sendMessage(prompt);
        
        // Ensure result.response.text() is awaited
        const responseText = await result.response.text();
        console.log("AI Response:", responseText);

        // Parse JSON safely
        const parsedResponse = JSON.parse(responseText);

        return NextResponse.json({ result: parsedResponse });
    } catch (e) {
        console.error("Error processing request:", e);
        return NextResponse.json({ error: e.message || "Unknown error occurred" });
    }
}
