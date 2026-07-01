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
Return ONLY valid JSON.

Schema:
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

    return Response.json({
      result: response.text || "{}",
    });

  } catch (error) {
    return Response.json(
      { error: "API failed" },
      { status: 500 }
    );
  }
}