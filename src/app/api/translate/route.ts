import { NextResponse } from "next/server";
import { google } from "@ai-sdk/google";
import { generateText } from "ai";

const model = google("gemini-2.0-flash-exp");

// const model = google("gemini-2.0-flash-exp", {
//   apiKey: process.env.GOOGLE_API_KEY,
// });

export async function POST(req: Request) {
  const { text } = await req.json();

  try {
    const response = await generateText({
      model,
      prompt: `Translate the following English text to Arabic.
// Return ONLY the Arabic word/phrase without any explanation:\n\n${text}`,
    });
    return NextResponse.json({ translated: response.text });
  } catch (err: any) {
    console.error("Error:", err.message);
    return NextResponse.json({ error: "Translation failed", details: err.message }, { status: 500 });
  }
}




