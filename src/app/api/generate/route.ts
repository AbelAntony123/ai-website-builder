import { GoogleGenAI } from "@google/genai";

export async function POST(req: Request) {
  try {
    const { businessName, businessType, description } =
      await req.json();

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!,
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are a website generator.

Return ONLY valid JSON. No markdown. No explanation.

Format:
{
  "heroTitle": string,
  "heroSubtitle": string,
  "about": string,
  "services": string[],
  "cta": string
}

Business:
Name: ${businessName}
Type: ${businessType}
Description: ${description}
`,
    });

    let text = response.text || "{}";

    // clean any accidental formatting
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return Response.json({
      result: text,
    });

  } catch (error) {
    return Response.json(
      { error: "AI generation failed" },
      { status: 500 }
    );
  }
}