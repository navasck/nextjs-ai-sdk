import { NextResponse } from "next/server";
import { google } from "@ai-sdk/google";
import { generateText } from "ai";

const model = google("gemini-2.0-flash-exp");

export async function POST(req: Request) {
  const { text } = await req.json();

  try {
    const response = await generateText({
      model,
      prompt: `Transliterate the following English text into Arabic script (phonetic spelling).
Return ONLY the Arabic letters, without translation, meaning, or explanation:\n\n${text}`,
    });

    const transliteration = response.text;
    return NextResponse.json({ transliterated: transliteration });
  } catch (err: any) {
    console.error("Error:", err.message);
    return NextResponse.json(
      { error: "Transliteration failed", details: err.message },
      { status: 500 }
    );
  }
}
